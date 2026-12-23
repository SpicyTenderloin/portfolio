// Interactive GLB assembly viewer with a part legend.
//
// The GLB holds one group node per component, named "<category>~<label>", with one child mesh
// per body named "<category>~<label>~<subgroup>~<body>" (GLTFLoader turns spaces into "_";
// the subgroup may be empty). Each body's category sets its colour (CATEGORIES below), and the
// legend shows a key for the categories in use. The legend is a tree: component, then
// subgroup, then body. Every entry has a button that shows or hides everything under it, and
// entries with more than one body get an arrow that expands the level below.
// A body name may end "~<frame body>": it stands in for that frame body (a frame screw moved
// out and lengthened by the printed part it passes through), which hides while it shows.
// Visibility is kept as a wanted flag per mesh, so the swap never fights the user's toggles.
// A component label ending "(alternative)" starts hidden. The include's data-exclusive lists
// groups of components (labels joined by "|", groups by ";") that never show together:
// showing one hides the rest of its group.
const CATEGORIES = {
  mine: { name: "My designs", color: 0x2f7fe0, metalness: 0.05, roughness: 0.6 },
  claude: { name: "AI-assisted design", color: 0x19b996, metalness: 0.05, roughness: 0.6 },
  online: { name: "Prints from online", color: 0xf08a24, metalness: 0.05, roughness: 0.6 },
  frame: { name: "Frame (open source)", color: 0x2a2c30, metalness: 0.25, roughness: 0.45 },
  pad: { name: "Battery pad", color: 0x4a4c50, metalness: 0, roughness: 0.9 },
  screws: { name: "Screws", color: 0xc8ccd2, metalness: 0.85, roughness: 0.3 },
};
const ORDER = ["mine", "claude", "online", "frame", "pad", "screws"];
const clean = (s) => (s || "").replace(/_/g, " ").trim();
const plain = (label) => label.replace(/ \(alternative\)$/, "");

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

function meshesOf(node) {
  return node.mesh ? [node.mesh] : node.children.flatMap(meshesOf);
}

async function initViewer(container) {
  if (container.dataset.ready) return;
  container.dataset.ready = "1";
  const legend = container.querySelector(".assembly-legend");
  const status = el("p", "step-viewer-status", "Loading 3D model...");
  container.appendChild(status);

  try {
    const [THREE, { OrbitControls }, { GLTFLoader }] = await Promise.all([
      import("three"),
      import("three/addons/controls/OrbitControls.js"),
      import("three/addons/loaders/GLTFLoader.js"),
    ]);
    const gltf = await new GLTFLoader().loadAsync(container.dataset.glbSrc);
    status.remove();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 1, 5000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.prepend(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x444455, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(150, 250, 200);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 0.5);
    fill.position.set(-200, 100, -150);
    scene.add(fill);

    const model = gltf.scene;
    scene.add(model);

    // Build the tree: components -> optional subgroups -> bodies.
    const components = [];
    const byName = new Map();
    const usedCats = new Set();
    model.traverse((o) => {
      if (!o.isMesh) return;
      const groupName = o.parent && o.parent !== model ? o.parent.name : o.name;
      const [gcat, glabel] = groupName.split("~");
      const [bcat, , sub, body, replaces] = o.name.split("~");
      o.userData.wanted = true;
      if (replaces) o.userData.replaces = clean(replaces);
      const compCat = CATEGORIES[gcat] ? gcat : "mine";
      const cat = CATEGORIES[bcat] ? bcat : compCat;
      usedCats.add(cat);
      let comp = byName.get(groupName);
      if (!comp) {
        comp = { name: clean(glabel || groupName), cat: compCat, children: [] };
        byName.set(groupName, comp);
        components.push(comp);
      }
      let parent = comp;
      if (clean(sub)) {
        parent = comp.children.find((c) => !c.mesh && c.name === clean(sub));
        if (!parent) {
          parent = { name: clean(sub), cat, children: [] };
          comp.children.push(parent);
        }
      }
      const c = CATEGORIES[cat];
      o.material = new THREE.MeshStandardMaterial({ color: c.color, metalness: c.metalness, roughness: c.roughness });
      // Flat shading from the exact STL triangles, so sharp edges stay sharp.
      o.geometry = o.geometry.toNonIndexed();
      o.geometry.computeVertexNormals();
      parent.children.push({ name: clean(body) || comp.name, cat, mesh: o });
    });

    const box = new THREE.Box3().setFromObject(model);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    camera.position.copy(center).add(new THREE.Vector3(0.55, 0.45, 0.7).multiplyScalar(size * 1.2));
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(center);
    controls.enableDamping = true;
    controls.update();

    // Resolve stand-ins to the frame bodies they replace, by body name.
    const allBodies = [];
    const collect = (n) => (n.mesh ? allBodies.push(n) : n.children.forEach(collect));
    components.forEach(collect);
    // A stand-in (a frame screw moved out and lengthened for a printed part) only shows while
    // that part does; then it takes the frame screw's place. Otherwise the frame screw shows.
    const standIns = components.flatMap((comp) => {
      const parts = meshesOf(comp).filter((m) => !m.userData.replaces);
      return meshesOf(comp)
        .filter((m) => m.userData.replaces)
        .map((m) => ({ mesh: m, parts, target: allBodies.find((t) => t.name === m.userData.replaces && t.mesh !== m) }))
        .filter((r) => r.target);
    });
    function apply() {
      allBodies.forEach((b) => (b.mesh.visible = b.mesh.userData.wanted));
      standIns.forEach((r) => {
        const active = r.mesh.userData.wanted && r.parts.some((m) => m.userData.wanted);
        r.mesh.visible = active;
        if (active) r.target.mesh.visible = false;
      });
    }

    const groups = (container.dataset.exclusive || "").split(";").filter(Boolean).map((g) => g.split("|"));
    const buttons = []; // [node, button]

    function refreshAll() {
      for (const [node, btn] of buttons) {
        const meshes = meshesOf(node);
        const shown = meshes.filter((m) => m.userData.wanted).length;
        btn.setAttribute("aria-pressed", String(shown > 0));
        btn.classList.toggle("assembly-partial", shown > 0 && shown < meshes.length);
      }
    }
    function hideRivals(comp) {
      const group = groups.find((g) => g.includes(plain(comp.name)));
      if (!group) return;
      components
        .filter((q) => q !== comp && group.includes(plain(q.name)))
        .forEach((q) => meshesOf(q).forEach((m) => (m.userData.wanted = false)));
    }
    const highlight = (meshes, on) => meshes.forEach((m) => m.material.emissive.setHex(on ? 0x333333 : 0x000000));
    const swatchFor = (cat) => {
      const sw = el("span", "assembly-swatch");
      sw.style.background = `#${new THREE.Color(CATEGORIES[cat].color).getHexString()}`;
      return sw;
    };

    function render(node, comp, depth) {
      const li = el("li");
      const row = el("div", "assembly-row");
      const btn = el("button", "assembly-toggle");
      btn.type = "button";
      btn.title = "Click to show or hide";
      btn.append(swatchFor(node.cat), document.createTextNode(depth === 0 ? plain(node.name) : node.name));
      const meshes = meshesOf(node);
      btn.addEventListener("click", () => {
        const on = !meshes.some((m) => m.userData.wanted);
        meshes.forEach((m) => (m.userData.wanted = on));
        if (on) hideRivals(comp);
        apply();
        refreshAll();
      });
      btn.addEventListener("mouseenter", () => highlight(meshes, true));
      btn.addEventListener("mouseleave", () => highlight(meshes, false));
      buttons.push([node, btn]);
      row.append(btn);
      li.append(row);

      // A component whose only child is its one body needs no arrow.
      const kids = node.children || [];
      if (kids.length > 1 || (kids.length === 1 && !kids[0].mesh)) {
        const arrow = el("button", "assembly-expand", "▸");
        arrow.type = "button";
        arrow.title = "Show the parts";
        arrow.setAttribute("aria-expanded", "false");
        const list = el("ul", "assembly-bodies");
        list.hidden = true;
        const sorted = [...kids].sort((a, b) =>
          !a.mesh === !b.mesh ? a.name.localeCompare(b.name, undefined, { numeric: true }) : a.mesh ? 1 : -1);
        sorted.forEach((k) => list.append(render(k, comp, depth + 1)));
        arrow.addEventListener("click", () => {
          list.hidden = !list.hidden;
          arrow.setAttribute("aria-expanded", String(!list.hidden));
          arrow.textContent = list.hidden ? "▸" : "▾";
        });
        row.prepend(arrow);
        li.append(list);
      } else {
        row.prepend(el("span", "assembly-expand-spacer"));
      }
      return li;
    }

    // Button that folds the whole list away, so it doesn't cover the model.
    const headRow = el("li", "assembly-head");
    const fold = el("button", "assembly-toggle assembly-minimise", "▾ Parts");
    fold.type = "button";
    fold.title = "Hide the parts list";
    fold.setAttribute("aria-expanded", "true");
    fold.addEventListener("click", () => {
      const folded = legend.classList.toggle("assembly-folded");
      fold.textContent = folded ? "▸ Parts" : "▾ Parts";
      fold.title = folded ? "Show the parts list" : "Hide the parts list";
      fold.setAttribute("aria-expanded", String(!folded));
    });
    headRow.append(fold);
    legend.append(headRow);

    // Key for the colour categories in use.
    const keyRow = el("li", "assembly-key");
    ORDER.filter((c) => usedCats.has(c)).forEach((c) => {
      const item = el("span", "assembly-key-item");
      item.append(swatchFor(c), document.createTextNode(CATEGORIES[c].name));
      keyRow.append(item);
    });
    legend.append(keyRow);

    components.sort((a, b) => ORDER.indexOf(a.cat) - ORDER.indexOf(b.cat));
    for (const comp of components) {
      if (/\(alternative\)$/.test(comp.name)) meshesOf(comp).forEach((m) => (m.userData.wanted = false));
      legend.append(render(comp, comp, 0));
    }
    apply();
    refreshAll();

    const resize = () => {
      const w = container.clientWidth, h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    new ResizeObserver(resize).observe(container);
    renderer.setAnimationLoop(() => {
      controls.update();
      renderer.render(scene, camera);
    });
  } catch (err) {
    status.textContent = "Couldn't load the 3D model.";
    console.error(err);
  }
}

document.querySelectorAll(".assembly-viewer").forEach(initViewer);
