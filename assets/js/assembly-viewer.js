// Interactive GLB assembly viewer: orbit, plus a legend that shows/hides each part
// and highlights it on hover. Parts whose name starts with "Frame" or matches
// FRAME_PARTS are drawn muted, so the user's own designs stand out. Parts named
// "(alternative)" start hidden, for mounts that swap with another one. The include's
// data-exclusive lists groups of parts (names joined by "|", groups by ";") that
// never show together: showing one hides the rest of its group.
const FRAME_PARTS = /^(Frame|Battery pad)/;

async function initViewer(container) {
  if (container.dataset.ready) return;
  container.dataset.ready = "1";
  const legend = container.querySelector(".assembly-legend");
  const status = document.createElement("p");
  status.className = "step-viewer-status";
  status.textContent = "Loading 3D model...";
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
    const parts = [];
    model.traverse((o) => {
      if (!o.isMesh) return;
      const name = (o.name || o.parent.name).replace(/_/g, " ");
      const base = o.geometry.attributes.color ? null : o.material.color;
      const mat = new THREE.MeshStandardMaterial({
        vertexColors: !!o.geometry.attributes.color,
        color: base || 0xffffff,
        metalness: FRAME_PARTS.test(name) ? 0.3 : 0.05,
        roughness: FRAME_PARTS.test(name) ? 0.5 : 0.65,
      });
      o.material = mat;
      // Flat shading from the exact STL triangles, so sharp edges stay sharp.
      o.geometry = o.geometry.toNonIndexed();
      o.geometry.computeVertexNormals();
      parts.push({ name, mesh: o, mine: !FRAME_PARTS.test(name) });
    });

    const box = new THREE.Box3().setFromObject(model);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    camera.position.copy(center).add(new THREE.Vector3(0.55, 0.45, 0.7).multiplyScalar(size * 1.2));
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(center);
    controls.enableDamping = true;
    controls.update();

    const groups = (container.dataset.exclusive || "").split(";").filter(Boolean).map((g) => g.split("|"));
    const label = (n) => n.replace(/ \(alternative\)$/, "");
    const setVisible = (p, on) => {
      p.mesh.visible = on;
      p.btn.setAttribute("aria-pressed", String(on));
    };

    // Legend: user's parts first, frame last. Click toggles, hover highlights.
    parts.sort((a, b) => Number(b.mine) - Number(a.mine));
    for (const p of parts) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      const swatch = document.createElement("span");
      swatch.className = "assembly-swatch";
      const c = p.mesh.geometry.attributes.color;
      swatch.style.background = c
        ? `rgb(${[0, 1, 2].map((i) => Math.round(Math.pow(c.array[i] / (c.normalized ? 255 : 1), 1 / 2.2) * 255)).join(",")})`
        : `#${p.mesh.material.color.getHexString()}`;
      btn.append(swatch, document.createTextNode(label(p.name)));
      p.btn = btn;
      btn.title = "Click to show or hide";
      if (/\(alternative\)/.test(p.name)) p.mesh.visible = false;
      btn.setAttribute("aria-pressed", String(p.mesh.visible));
      btn.addEventListener("click", () => {
        const on = !p.mesh.visible;
        setVisible(p, on);
        if (!on) return;
        const group = groups.find((g) => g.includes(label(p.name)));
        if (group) parts.filter((q) => q !== p && group.includes(label(q.name))).forEach((q) => setVisible(q, false));
      });
      btn.addEventListener("mouseenter", () => p.mesh.material.emissive.setHex(0x333333));
      btn.addEventListener("mouseleave", () => p.mesh.material.emissive.setHex(0x000000));
      if (!p.mine) li.className = "assembly-frame-part";
      li.append(btn);
      legend.append(li);
    }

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
