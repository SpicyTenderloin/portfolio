// Interactive GLB assembly viewer with a part legend.
//
// The GLB holds one group node per component, named "<category>~<label>", with one child mesh
// per body named "<category>~<label>~<subgroup>~<body>" (GLTFLoader turns spaces into "_";
// the subgroup may be empty). Each body's category sets its colour (CATEGORIES below), and the
// legend shows a key for the categories in use. The legend is a tree: component, then
// subgroup, then body. Every entry has a button that shows or hides everything under it, and
// entries with more than one body get an arrow that expands the level below.
// A body name may end "~<frame body>": it stands in for that frame body (a frame screw moved
// out and lengthened by the printed part it passes through), which hides while it shows. The two share
// the frame body's row in the legend (user, 2026-12-24), so a stand-in isn't listed under its own part.
// Visibility is kept as a wanted flag per mesh, so the swap never fights the user's toggles.
// A component label ending "(alternative)" starts hidden. The include's data-exclusive lists the
// components that come in several versions, as "Folder name=label|label", groups split by ";". Only one
// version of a group shows at a time, and the legend keeps them under one folder (user, 2026-12-24). The
// folder's own button hides the version showing, or brings back the last one shown.
// data-pairs lists versions that only fit each other ("label|label", pairs split by ";"), such as a camera
// cap and its mount: showing one swaps the other folder to its partner, or lines it up if that folder is hidden.
// Viewers open with the parts list folded and, with data-livery, every control hidden but one
// button (user, 2026-12-24). Clicking the model only paints while the controls show.
// With data-livery set, a bar above the viewer switches between those category colours and a livery the
// visitor paints: pick a filament, then click a part on the model. The parts list only shows with the category colours. The
// raised (or sunken) stripes on the STRIPED parts take their own colour. The livery is kept in the
// browser, and "Copy link" puts it in a ?livery= address, three characters of part name hash and
// one of colour per painted piece, so renamed parts just fall back to the default.
// A second GLB (the include's "extra") can add bought parts such as motors. Bodies in the "bought" category keep the
// materials in their GLB, lit by a studio reflection so metal looks like metal, and can't be painted.
const CATEGORIES = {
  mine: { name: "My designs", color: 0x2f7fe0, metalness: 0.05, roughness: 0.6 },
  claude: { name: "AI-assisted design", color: 0x19b996, metalness: 0.05, roughness: 0.6 },
  online: { name: "Prints from online", color: 0xf08a24, metalness: 0.05, roughness: 0.6 },
  frame: { name: "Frame (open source)", color: 0x2a2c30, metalness: 0.25, roughness: 0.45 },
  pad: { name: "Battery pad", color: 0x4a4c50, metalness: 0, roughness: 0.9 },
  screws: { name: "Screws", color: 0xc3c7cc, metalness: 0.95, roughness: 0.22 },
  bought: { name: "Bought parts (real colours)", color: 0x6f7f95, metalness: 0.2, roughness: 0.5 },
};
const ORDER = ["mine", "claude", "online", "bought", "frame", "pad", "screws"];
// The PETG spools, plus black and white. The keys go in saved liveries and links: don't change them.
const FILAMENTS = {
  c: { name: "Vivid Cyan", color: 0x14b2c0 },
  p: { name: "Hot Pink", color: 0xff007f },
  y: { name: "Yellow", color: 0xffff00 },
  k: { name: "Black", color: 0x17181a },
  w: { name: "White", color: 0xf4f4f2 },
};
const PRINTED = ["mine", "claude", "online"]; // categories that can be painted
// The colourway a design starts from: Sunchaser's, chosen by the user. Each rule paints the bodies (or
// stripes) whose "component/body" it matches, later rules over earlier ones.
const DEFAULT_PAINT = {
  body: [
    [/./, "w"],
    [/bumper$|^Camera cap|^XR4.*Centre bridge$/, "p"],
    [/Camera cap sun$/, "y"],
    [/^Motor guards.*\/(Motor guard, f|F)ront/, "p"],
    [/^Motor guards.*\/(Motor guard, r|R)ear/, "y"],
    [/\/Side graphic magenta/, "p"],
    [/\/Side graphic teal/, "c"],
    [/\/Side graphic yellow/, "y"],
  ],
  stripes: [[/^GPS and antenna mount/, "c"], [/^Motor guards.*\/Motor guard, rear/, "c"]],
};
const defaultPaint = (q) => DEFAULT_PAINT[q.kind].reduce((f, [match, next]) => (match.test(q.key) ? next : f), "w");
const STRIPED = /^(GPS pod|Motor guard,)/;
const clean = (s) => (s || "").replace(/_/g, " ").trim();
const plain = (label) => label.replace(/ \(alternative\)$/, "");

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

const hex = (color) => `#${color.toString(16).padStart(6, "0")}`;
const hash3 = (s) => {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  return (h % 46656).toString(36).padStart(3, "0");
};

// Finds the stripes on a printed part from its triangles, so nothing in the CAD has to mark them.
// Faces are grouped into smooth patches split at sharp edges. A stripe is a narrow patch with only
// outside corners round it (a raised rib) or only inside corners (a groove). Its 0.6 mm side walls
// go with it. Returns one flag per triangle.
// "round" is for the motor guards, whose ribs face away from the part's own middle rather than sideways.
function findStripes(geometry, round) {
  const pos = geometry.attributes.position, idx = geometry.index;
  const n = idx.count / 3;
  const ids = new Map(), weld = [];
  for (let i = 0; i < pos.count; i++) {
    const k = [pos.getX(i), pos.getY(i), pos.getZ(i)].map((v) => Math.round(v * 1000)).join();
    if (!ids.has(k)) ids.set(k, i);
    weld.push(ids.get(k));
  }
  const P = (i) => [pos.getX(i), pos.getY(i), pos.getZ(i)];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const faces = [], edges = new Map();
  for (let f = 0; f < n; f++) {
    const v = [0, 1, 2].map((k) => weld[idx.getX(3 * f + k)]);
    const c = cross(sub(P(v[1]), P(v[0])), sub(P(v[2]), P(v[0])));
    const len = Math.hypot(...c) || 1e-12;
    faces.push({ v, area: len / 2, normal: c.map((q) => q / len) });
    for (let k = 0; k < 3; k++) {
      const a = v[k], b = v[(k + 1) % 3], key = a < b ? `${a},${b}` : `${b},${a}`;
      if (!edges.has(key)) edges.set(key, []);
      edges.get(key).push(f);
    }
  }
  const root = faces.map((_, i) => i);
  const find = (i) => {
    while (root[i] !== i) i = root[i] = root[root[i]];
    return i;
  };
  const sharp = [];
  for (const [key, pair] of edges) {
    if (pair.length !== 2) continue;
    const [f, g] = pair, [a, b] = key.split(",").map(Number);
    if (dot(faces[f].normal, faces[g].normal) > 0.9) root[find(f)] = find(g);
    else {
      const apex = faces[g].v.find((q) => q !== a && q !== b);
      const convex = dot(faces[f].normal, sub(P(apex), P(a))) < 0;
      sharp.push({ f, g, convex, length: Math.hypot(...sub(P(a), P(b))) });
    }
  }
  const patches = new Map();
  faces.forEach((face, f) => {
    const id = find(f);
    if (!patches.has(id)) patches.set(id, { area: 0, normal: [0, 0, 0], x: 0, z: 0, out: 0, in: 0, next: new Map() });
    const p = patches.get(id);
    p.area += face.area;
    face.normal.forEach((q, k) => (p.normal[k] += q * face.area));
    p.x += (P(face.v[0])[0] + P(face.v[1])[0] + P(face.v[2])[0]) / 3 * face.area;
    p.z += (P(face.v[0])[2] + P(face.v[1])[2] + P(face.v[2])[2]) / 3 * face.area;
  });
  for (const { f, g, convex, length } of sharp) {
    const a = find(f), b = find(g);
    if (a === b) continue;
    for (const [p, q] of [[a, b], [b, a]]) {
      patches.get(p)[convex ? "out" : "in"] += length;
      patches.get(p).next.set(q, (patches.get(p).next.get(q) || 0) + length);
    }
  }
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox, mid = [(min.x + max.x) / 2, (min.z + max.z) / 2];
  const chosen = new Set();
  for (const [id, p] of patches) {
    const edge = p.out + p.in;
    let outward = (p.normal[0] / p.area) * Math.sign(p.x);
    if (round) {
      const x = p.x / p.area - mid[0], z = p.z / p.area - mid[1];
      outward = (p.normal[0] * x + p.normal[2] * z) / (p.area * (Math.hypot(x, z) || 1));
    }
    const width = (2 * p.area) / edge;
    const raised = p.in < 0.02 * edge && outward > 0.5;
    const sunken = p.out < 0.02 * edge && (p.normal[1] / p.area > 0.3 || outward > 0.5);
    if (!(raised || sunken) || p.area < 4 || p.area > 80 || width < 0.6 || width > 2.2) continue;
    chosen.add(id);
    for (const [q, shared] of p.next) if (patches.get(q).area < shared * 1.1) chosen.add(q);
  }
  return faces.map((_, f) => chosen.has(find(f)));
}

// Normals for smooth curves with crisp edges: each corner averages the triangles round its vertex
// that face within CREASE of its own, weighted by area so slivers don't smear the flat faces.
// Points within about 0.04 mm count as one, which bridges hairline strips and unjoined corners in the CAD.
const CREASE = Math.cos((28 * Math.PI) / 180);
function creasedNormals(geometry) {
  const pos = geometry.attributes.position.array, corners = geometry.index.array;
  const n = corners.length / 3, count = pos.length / 3;
  const seen = new Map(), weld = new Uint32Array(count);
  const grid = (v) => Math.round(v * 25) + 8192;
  for (let i = 0; i < count; i++) {
    const key = (grid(pos[3 * i]) * 16384 + grid(pos[3 * i + 1])) * 16384 + grid(pos[3 * i + 2]);
    if (!seen.has(key)) seen.set(key, i);
    weld[i] = seen.get(key);
  }
  const area = new Float32Array(3 * n), unit = new Float32Array(3 * n);
  const start = new Uint32Array(count + 1), fill = new Uint32Array(count), around = new Uint32Array(3 * n);
  for (let f = 0; f < n; f++) {
    const a = 3 * corners[3 * f], b = 3 * corners[3 * f + 1], c = 3 * corners[3 * f + 2];
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
    const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    const q = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    const len = Math.hypot(...q) || 1;
    for (let k = 0; k < 3; k++) {
      area[3 * f + k] = q[k];
      unit[3 * f + k] = q[k] / len;
      start[weld[corners[3 * f + k]] + 1]++;
    }
  }
  for (let i = 0; i < count; i++) start[i + 1] += start[i];
  for (let i = 0; i < 3 * n; i++) {
    const v = weld[corners[i]];
    around[start[v] + fill[v]++] = Math.floor(i / 3);
  }
  const out = new Float32Array(9 * n);
  for (let i = 0; i < 3 * n; i++) {
    const v = weld[corners[i]], f = 3 * Math.floor(i / 3), x = unit[f], y = unit[f + 1], z = unit[f + 2];
    let nx = 0, ny = 0, nz = 0;
    for (let j = start[v]; j < start[v + 1]; j++) {
      const g = 3 * around[j];
      if (x * unit[g] + y * unit[g + 1] + z * unit[g + 2] < CREASE) continue;
      nx += area[g];
      ny += area[g + 1];
      nz += area[g + 2];
    }
    const len = Math.hypot(nx, ny, nz);
    out.set(len ? [nx / len, ny / len, nz / len] : [x, y, z], 3 * i);
  }
  return out;
}

function meshesOf(node) {
  return node.mesh ? [node.mesh] : node.children.flatMap(meshesOf);
}

// A soft live shadow on the floor (user, 2026-12-26): the model flattened along the light, then blurred.
// Only the larger parts cast it, and it is redrawn only while the light or the parts change, to stay quick.
// Returns the function that redraws it for a light leaning (x, z) per unit of height.
function floorShadow(THREE, renderer, scene, box) {
  const centre = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  const width = 1.7 * Math.max(size.x, size.z), floor = box.min.y - 0.01 * width;
  const target = () => new THREE.WebGLRenderTarget(512, 512);
  let from = target(), to = target();

  const below = new THREE.OrthographicCamera(-width / 2, width / 2, width / 2, -width / 2, 0, size.y + 0.02 * width);
  below.position.set(centre.x, floor, centre.z);
  below.up.set(0, 0, 1);
  below.lookAt(centre.x, floor + 1, centre.z);
  below.layers.set(1);
  // Parts nearer the floor are darker.
  const shade = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { lean: { value: new THREE.Vector2() }, ground: { value: floor } },
    vertexShader: `uniform vec2 lean; uniform float ground; varying float h;
      void main() {
        vec4 at = modelMatrix * vec4(position, 1.0);
        at.xz -= lean * (at.y - ground);
        gl_Position = projectionMatrix * viewMatrix * at;
        h = gl_Position.z * 0.5 + 0.5;
      }`,
    fragmentShader: "varying float h; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, mix(1.0, 0.45, h)); }",
  });

  const flat = "varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
  const blur = new THREE.ShaderMaterial({
    uniforms: { map: { value: null }, step: { value: new THREE.Vector2() } },
    vertexShader: flat,
    fragmentShader: `uniform sampler2D map; uniform vec2 step; varying vec2 at;
      void main() {
        float a = 0.0, total = 0.0;
        for (int i = -6; i <= 6; i++) { float w = exp(-float(i * i) / 14.0); a += w * texture2D(map, at + float(i) * step).a; total += w; }
        gl_FragColor = vec4(0.0, 0.0, 0.0, a / total);
      }`,
    blending: THREE.NoBlending, depthTest: false, depthWrite: false,
  });
  const page = new THREE.Scene(), pageCamera = new THREE.Camera();
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blur);
  sheet.frustumCulled = false;
  page.add(sheet);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(width, width), new THREE.ShaderMaterial({
    uniforms: { map: { value: null } },
    vertexShader: "varying vec2 at; void main() { at = vec2(uv.x, 1.0 - uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform sampler2D map; varying vec2 at; void main() { gl_FragColor = vec4(0.06, 0.08, 0.16, 0.42 * texture2D(map, at).a); }",
    transparent: true, depthWrite: false,
  }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(centre.x, floor, centre.z);
  scene.add(ground);

  return (x, z) => {
    shade.uniforms.lean.value.set(x, z);
    ground.visible = false;
    scene.overrideMaterial = shade;
    renderer.setRenderTarget(from);
    renderer.clear();
    renderer.render(scene, below);
    scene.overrideMaterial = null;
    for (const spread of [1, 2.2]) for (const [x, y] of [[spread, 0], [0, spread]]) {
      blur.uniforms.map.value = from.texture;
      blur.uniforms.step.value.set(x / 512, y / 512);
      renderer.setRenderTarget(to);
      renderer.render(page, pageCamera);
      [from, to] = [to, from];
    }
    renderer.setRenderTarget(null);
    ground.material.uniforms.map.value = from.texture;
    ground.visible = true;
  };
}

async function initViewer(container) {
  if (container.dataset.ready) return;
  container.dataset.ready = "1";
  const legend = container.querySelector(".assembly-legend");
  const livery = container.dataset.livery === "true";
  const status = el("p", "step-viewer-status", "Loading 3D model...");
  container.appendChild(status);

  try {
    const extraSrc = container.dataset.extraSrc;
    const [THREE, { OrbitControls }, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
      import("three"),
      import("three/addons/controls/OrbitControls.js"),
      import("three/addons/loaders/GLTFLoader.js"),
      extraSrc ? import("three/addons/environments/RoomEnvironment.js") : {},
    ]);
    const [gltf, extra] = await Promise.all([
      new GLTFLoader().loadAsync(container.dataset.glbSrc),
      // The quad still shows if the bought parts don't load.
      extraSrc ? new GLTFLoader().loadAsync(extraSrc).catch((err) => console.warn("Bought parts didn't load", err)) : null,
    ]);
    status.remove();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 1, 5000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.prepend(renderer.domElement);

    // Touch screens: the model is covered until tapped, so swipes over it still scroll the page and change tabs
    const cover = el("div", "assembly-cover");
    cover.append(el("span", "assembly-cover-hint", "Tap to rotate"));
    renderer.domElement.after(cover);
    const area = container.parentElement;                 // the paint buttons sit above the model
    area.addEventListener("click", (e) => { if (e.isTrusted) container.classList.add("in-use"); });
    document.addEventListener("pointerdown", (e) => {
      if (!area.contains(e.target)) container.classList.remove("in-use");
    });

    const sky = new THREE.HemisphereLight(0xffffff, 0x444455, 1.1);
    scene.add(sky);
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(150, 250, 200);
    scene.add(key, key.target);
    const fill = new THREE.DirectionalLight(0xffffff, 0.5);
    fill.position.set(-200, 100, -150);
    scene.add(fill);

    const model = gltf.scene;
    let studio = null;
    if (extra) {
      model.add(...extra.scene.children);
      const pmrem = new THREE.PMREMGenerator(renderer);
      studio = pmrem.fromScene(new RoomEnvironment(renderer), 0.03).texture;
    }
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
      const own = o.material;
      const material = () => {
        // Stainless bolts: bare metal is as dark as what it reflects, so they need the studio too
        if (cat === "screws") return new THREE.MeshStandardMaterial({ color: c.color, metalness: studio ? c.metalness : 0.4, roughness: c.roughness, envMap: studio || null, envMapIntensity: 0.6 });
        if (cat !== "bought") return new THREE.MeshStandardMaterial({ color: c.color, metalness: c.metalness, roughness: c.roughness });
        const m = own.clone();
        m.envMap = studio;
        m.envMapIntensity = 0.8;
        if (own.name === "steel") {
          m.color.setHex(CATEGORIES.screws.color);
          m.metalness = CATEGORIES.screws.metalness;
          m.roughness = CATEGORIES.screws.roughness;
          m.envMapIntensity = 0.6;
        }
        return m;
      };
      const name = clean(body) || comp.name;
      const stripes = livery && PRINTED.includes(cat) && STRIPED.test(plain(name)) ? findStripes(o.geometry, plain(name).startsWith("Motor guard,")) : [];
      const normals = creasedNormals(o.geometry);
      o.geometry = o.geometry.toNonIndexed();
      o.geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
      const surfaces = [{ key: `${plain(comp.name)}/${plain(name)}`, kind: "body", cat, material: material() }];
      if (stripes.includes(true)) {
        // Body triangles first, then the stripes, each drawn with its own material.
        const src = o.geometry.attributes.position.array, order = stripes.map((_, f) => f).sort((a, b) => stripes[a] - stripes[b]);
        const sorted = (from) => {
          const out = new Float32Array(from.length);
          order.forEach((f, i) => out.set(from.subarray(9 * f, 9 * f + 9), 9 * i));
          return new THREE.BufferAttribute(out, 3);
        };
        o.geometry = new THREE.BufferGeometry().setAttribute("position", sorted(src)).setAttribute("normal", sorted(normals));
        const split = 3 * stripes.filter((q) => !q).length;
        o.geometry.addGroup(0, split, 0);
        o.geometry.addGroup(split, 3 * stripes.length - split, 1);
        surfaces.push({ key: `${surfaces[0].key}#stripes`, kind: "stripes", cat, material: material() });
      }
      o.material = surfaces.length > 1 ? surfaces.map((q) => q.material) : surfaces[0].material;
      o.userData.surfaces = surfaces;
      parent.children.push({ name, cat, mesh: o });
    });

    const box = new THREE.Box3().setFromObject(model);
    const drawShadow = floorShadow(THREE, renderer, scene, box);
    model.traverse((o) => {
      if (!o.isMesh) return;
      o.geometry.computeBoundingSphere();
      if (o.geometry.boundingSphere.radius > 8) o.layers.enable(1);   // mm; screws and the like cast nothing you'd notice
    });
    let shadowDue = true, lit = null;
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    const openingView = () => camera.position.copy(center).add(new THREE.Vector3(0.55, 0.45, 0.7).multiplyScalar(size * (extra ? 0.95 * Math.max(1, 1.2 / camera.aspect) : 1.2))); // props reach the sides on a phone
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(center);
    controls.enableDamping = true;

    // Resolve stand-ins to the frame bodies they replace, by body name.
    const allBodies = [];
    const collect = (n) => (n.mesh ? allBodies.push(n) : n.children.forEach(collect));
    components.forEach(collect);
    // A stand-in (a frame screw moved out and lengthened for a printed part) takes the frame screw's
    // place while that part shows. It leaves its part's tree and follows the frame screw's button.
    const swaps = new Map(); // frame body -> [{ mesh, parts, owner }]
    for (const comp of components) {
      const parts = meshesOf(comp).filter((m) => !m.userData.replaces);
      const moveOut = (node) => {
        node.children = node.children.filter((c) => {
          if (!c.mesh) return moveOut(c).children.length;
          const target = c.mesh.userData.replaces && allBodies.find((t) => t.name === c.mesh.userData.replaces && t !== c);
          if (!target) return true;
          if (!swaps.has(target.mesh)) swaps.set(target.mesh, []);
          swaps.get(target.mesh).push({ mesh: c.mesh, parts, owner: plain(comp.name) });
          return false;
        });
        return node;
      };
      moveOut(comp);
    }
    const swapFor = (mesh) => (swaps.get(mesh) || []).find((q) => q.parts.some((m) => m.userData.wanted));
    function apply() {
      allBodies.forEach((b) => (b.mesh.visible = b.mesh.userData.wanted));
      for (const [mesh, options] of swaps) {
        const active = swapFor(mesh);
        options.forEach((q) => (q.mesh.visible = q === active && mesh.userData.wanted));
        if (active) mesh.visible = false;
      }
      shadowDue = true;
    }

    const groups = (container.dataset.exclusive || "").split(";").filter(Boolean).map((g) => {
      const [name, labels] = g.split("=");
      const versions = labels.split("|").map((label) => components.find((q) => plain(q.name) === label)).filter(Boolean);
      // What the folder shows first: the version that starts visible, or else the newest (listed last).
      const last = versions.find((q) => !/\(alternative\)$/.test(q.name)) || versions[versions.length - 1];
      return { name, children: versions, last, folder: true };
    }).filter((g) => g.children.length > 1);
    const pairs = (container.dataset.pairs || "").split(";").filter(Boolean)
      .map((p) => p.split("|").map((label) => components.find((q) => plain(q.name) === label)));
    const shows = (node) => meshesOf(node).some((m) => m.userData.wanted);
    const buttons = []; // [node, button]

    function refreshAll() {
      for (const [node, btn] of buttons) {
        if (node.folder) {
          node.last = node.children.find(shows) || node.last;
          btn.firstChild.replaceWith(swatchFor(node.last.cat));
        }
        const meshes = meshesOf(node.folder ? node.last : node);
        const shown = meshes.filter((m) => m.userData.wanted).length;
        btn.setAttribute("aria-pressed", String(shown > 0));
        btn.classList.toggle("assembly-partial", shown > 0 && shown < meshes.length);
        if (swaps.has(node.mesh)) {
          const active = swapFor(node.mesh);
          btn.lastChild.textContent = active ? `${node.name}, longer` : node.name;
          btn.title = active ? `Longer to go through: ${active.owner}. Click to show or hide` : "Click to show or hide";
        }
      }
    }
    function hideRivals(comp) {
      const group = groups.find((g) => g.children.includes(comp));
      if (!group) return;
      group.children
        .filter((q) => q !== comp)
        .forEach((q) => meshesOf(q).forEach((m) => (m.userData.wanted = false)));
    }
    function matchPartner(comp) {
      const pair = pairs.find((p) => p.includes(comp));
      const partner = pair && pair.find((q) => q !== comp);
      const group = partner && groups.find((g) => g.children.includes(partner));
      if (!group) return;
      if (group.children.some((q) => q !== partner && shows(q))) {
        meshesOf(partner).forEach((m) => (m.userData.wanted = true));
        hideRivals(partner);
      }
      group.last = partner;
    }
    const glow = (surfaces, on) => surfaces.forEach((q) => q.material.emissive.setHex(on ? 0x333333 : 0x000000));
    const surfacesOf = (node) => meshesOf(node).flatMap((m) => m.userData.surfaces);
    const highlight = (meshes, on) => glow(meshes.flatMap((m) => [m, ...(swaps.get(m) || []).map((q) => q.mesh)]).flatMap((m) => m.userData.surfaces), on);
    const paint = livery ? createLivery() : null;
    const swatchFor = (cat) => {
      const sw = el("span", "assembly-swatch");
      sw.style.background = `#${new THREE.Color(CATEGORIES[cat].color).getHexString()}`;
      return sw;
    };

    // The livery: which filament each printed surface has, the bar that switches it on, and painting.
    function createLivery() {
      const printed = components.flatMap(surfacesOf).filter((q) => PRINTED.includes(q.cat));
      const storeKey = `livery:${container.dataset.glbSrc.split("?")[0]}`;
      const history = [];
      let brush = "c", on = false, design = {};
      const of = (q) => design[q.key] || defaultPaint(q);

      const fromLink = new URLSearchParams(location.search).get("livery");
      const read = (code) => {
        const found = {};
        for (const [, h, f] of (code || "").matchAll(/([0-9a-z]{3})([a-z])/g)) {
          const q = FILAMENTS[f] && printed.find((s) => hash3(s.key) === h);
          if (q) found[q.key] = f;
        }
        return found;
      };
      const code = () => printed.map((q) => hash3(q.key) + of(q)).join("");
      try {
        design = read(fromLink || localStorage.getItem(storeKey));
      } catch { /* storage blocked: start from the default */ }

      function refresh() {
        for (const q of printed) q.material.color.setHex(on ? FILAMENTS[of(q)].color : CATEGORIES[q.cat].color);
        undo.disabled = !history.length;
      }
      function change(next) {
        history.push(design);
        design = next;
        changed();
      }
      function changed() {
        refresh();
        try {
          localStorage.setItem(storeKey, code());
        } catch { /* storage blocked: the livery lasts until the page closes */ }
        // Once it differs from the link it came from, the address must not bring the old one back.
        const url = new URL(location.href);
        if (url.searchParams.has("livery")) {
          url.searchParams.delete("livery");
          window.history.replaceState(null, "", url);
        }
      }
      function apply(surfaces) {
        if (surfaces.every((q) => of(q) === brush)) return;
        change({ ...design, ...Object.fromEntries(surfaces.map((q) => [q.key, brush])) });
      }

      const bar = el("div", "livery-bar");
      const button = (text, title, click) => {
        const b = el("button", "livery-button", text);
        b.type = "button";
        b.title = title;
        b.addEventListener("click", click);
        return b;
      };
      const modes = el("div", "livery-group");
      modes.setAttribute("role", "group");
      modes.setAttribute("aria-label", "Colour the parts by");
      const byDesigner = button("By designer", "Colour the parts by who designed them", () => setMode(false));
      const byLivery = button("Part painter", "Paint the parts in the colours they will be printed in", () => setMode(true));
      modes.append(byDesigner, byLivery);

      const tools = el("div", "livery-group livery-tools");
      const brushes = Object.entries(FILAMENTS).map(([f, { name, color }]) => {
        const b = button("", name, () => {
          brush = f;
          refreshBrush();
        });
        b.className = "livery-filament";
        b.style.background = hex(color);
        b.setAttribute("aria-label", name);
        return [f, b];
      });
      const refreshBrush = () => brushes.forEach(([f, b]) => b.setAttribute("aria-pressed", String(f === brush)));
      const undo = button("Undo", "Undo the last change", () => {
        design = history.pop();
        changed();
      });
      const reset = button("Reset", "Back to the default colours (Undo brings yours back)", () => change({}));
      const copy = button("Copy link", "Copy a link that opens these colours", async () => {
        const url = new URL(location.href);
        url.searchParams.set("livery", code());
        try {
          await navigator.clipboard.writeText(url.href);
          copy.textContent = "Copied";
          setTimeout(() => (copy.textContent = "Copy link"), 1500);
        } catch {
          window.prompt("Copy this link:", url.href);
        }
      });
      tools.append(...brushes.map(([, b]) => b), undo, reset, copy, el("span", "livery-hint", "Pick a colour, then click a part."));
      bar.append(modes, tools);
      container.before(bar);

      // Everything starts hidden except this button, which sits on the model and moves into the bar once opened.
      let open = false;
      const painting = () => on && open;
      const controlsButton = button("", "", () => showControls(!open));
      // The parts list belongs to "By designer": in the painter you click the model itself.
      const showList = () => (legend.style.display = open && !on ? "" : "none");
      function showControls(value) {
        open = value;
        bar.style.display = open ? "" : "none";
        showList();
        controlsButton.textContent = open ? "Hide controls" : "Show controls";
        controlsButton.title = open ? "Show only the model" : "Choose which parts show, and try other colours";
        controlsButton.setAttribute("aria-expanded", String(open));
        controlsButton.style.cssText = open ? "" : "position:absolute;right:0.75rem;bottom:0.75rem;z-index:2";
        const focused = document.activeElement === controlsButton;
        (open ? modes : container).append(controlsButton);
        if (focused) controlsButton.focus();
        hover([]);
      }

      function setMode(value) {
        on = value;
        byDesigner.setAttribute("aria-pressed", String(!on));
        byLivery.setAttribute("aria-pressed", String(on));
        tools.hidden = !on;
        showList();
        // Brighter, more even light, so the colours look like the filament.
        sky.intensity = on ? 2.4 : 1.1;
        sky.groundColor.setHex(on ? 0x8a8a92 : 0x444455);
        hover([]);
        refresh();
      }

      // Painting on the model: a click that didn't turn the view.
      const canvas = renderer.domElement, ray = new THREE.Raycaster();
      let hovered = [], down = null, waiting = null;
      function hover(surfaces) {
        if (surfaces[0] === hovered[0]) return;
        glow(hovered, false);
        glow(surfaces, true);
        hovered = surfaces;
        canvas.style.cursor = surfaces.length ? "pointer" : "";
      }
      function under(e) {
        const r = canvas.getBoundingClientRect();
        ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
        const hit = ray.intersectObjects(allBodies.map((b) => b.mesh).filter((m) => m.visible), false)[0];
        const q = hit && hit.object.userData.surfaces[hit.face.materialIndex || 0];
        return q && PRINTED.includes(q.cat) ? [q] : [];
      }
      canvas.addEventListener("pointerdown", (e) => {
        down = e.isPrimary && e.button === 0 ? [e.clientX, e.clientY] : null;
      });
      canvas.addEventListener("pointerup", (e) => {
        if (painting() && down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 5) apply(under(e));
        down = null;
      });
      canvas.addEventListener("pointermove", (e) => {
        if (!painting() || e.buttons || e.pointerType === "touch") return;
        if (!waiting) requestAnimationFrame(() => {
          if (painting() && waiting) hover(under(waiting));
          waiting = null;
        });
        waiting = e;
      });
      canvas.addEventListener("pointerleave", () => {
        waiting = null;
        hover([]);
      });

      return {
        start() {
          refreshBrush();
          setMode(true);
          showControls(false);
        },
      };
    }

    function render(node, comp, depth) {
      const li = el("li");
      const row = el("div", "assembly-row");
      const btn = el("button", "assembly-toggle");
      btn.type = "button";
      btn.title = "Click to show or hide";
      // In a folder, "Motor guards v1" is just "v1".
      const label = plain(node.name), short = comp && comp.folder && label.startsWith(`${comp.name} v`) ? label.slice(comp.name.length + 1) : label;
      btn.append(swatchFor((node.folder ? node.last : node).cat), document.createTextNode(short));
      const under = meshesOf(node);
      btn.addEventListener("click", () => {
        const on = !shows(node);
        const meshes = node.folder && on ? meshesOf(node.last) : under;
        meshes.forEach((m) => (m.userData.wanted = on));
        if (on) {
          const version = node.folder ? node.last : depth && !comp.folder ? comp : node;
          hideRivals(version);
          matchPartner(version);
        }
        apply();
        refreshAll();
      });
      btn.addEventListener("mouseenter", () => highlight(under, true));
      btn.addEventListener("mouseleave", () => highlight(under, false));
      buttons.push([node, btn]);
      row.append(btn);
      li.append(row);

      // A component whose only child is its one body needs no arrow.
      const kids = node.children || [];
      if (kids.length > 1 || (kids.length === 1 && !kids[0].mesh)) {
        const arrow = el("button", "assembly-expand", "▸");
        arrow.type = "button";
        arrow.title = node.folder ? "Show the versions" : "Show the parts";
        arrow.setAttribute("aria-expanded", "false");
        const list = el("ul", "assembly-bodies");
        list.hidden = true;
        const sorted = node.folder ? kids : [...kids].sort((a, b) =>
          !a.mesh === !b.mesh ? a.name.localeCompare(b.name, undefined, { numeric: true }) : a.mesh ? 1 : -1);
        sorted.forEach((k) => list.append(render(k, node.folder || !comp || comp.folder ? node : comp, depth + 1)));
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

    components.filter((c) => /\(alternative\)$/.test(c.name)).forEach((c) => meshesOf(c).forEach((m) => (m.userData.wanted = false)));
    const rank = (node) => ORDER.indexOf((node.folder ? node.last : node).cat);
    [...groups, ...components.filter((c) => !groups.some((g) => g.children.includes(c)))]
      .sort((a, b) => rank(a) - rank(b))
      .forEach((node) => legend.append(render(node, null, 0)));
    apply();
    refreshAll();
    fold.click();
    if (paint) paint.start();

    // A viewer in a closed tab has no size, so the opening view waits until the tab is first shown.
    let opened = false;
    const resize = () => {
      const w = container.clientWidth, h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (!opened) openingView();
      opened = true;
    };
    resize();
    new ResizeObserver(resize).observe(container);
    renderer.setAnimationLoop(() => {
      if (!container.clientWidth) return;                 // in a closed tab
      controls.update();
      // The light stays over the viewer's left shoulder, so the shadow sweeps round as the model turns.
      const turn = controls.getAzimuthalAngle() - 0.8;
      if (shadowDue || Math.abs(turn - lit) > 0.002) {
        key.position.set(center.x + 250 * Math.sin(turn), center.y + 250, center.z + 250 * Math.cos(turn));
        key.target.position.copy(center);
        drawShadow(0.6 * Math.sin(turn), 0.6 * Math.cos(turn));
        lit = turn;
        shadowDue = false;
      }
      renderer.render(scene, camera);
    });
  } catch (err) {
    status.textContent = "Couldn't load the 3D model.";
    console.error(err);
  }
}

document.querySelectorAll(".assembly-viewer").forEach(initViewer);
