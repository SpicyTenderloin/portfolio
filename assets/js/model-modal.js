// Click a figure link with data-model="<folder url>/" to open that part in a 3D viewer.
// The folder holds manifest.json (a list of {file, name, color?, bodies?}) and the STLs.
// The panel is a tree: entries that share a name form one group; an entry with "bodies"
// ([{component, body, start, count}], triangle ranges in its STL) is split into one mesh per
// body, listed under its component, so every body can be switched on and off.
// The STL triangles are drawn as exported, flat shaded, with CAD-style edge lines.
// Drag to rotate, scroll or pinch to zoom, right-drag to pan. Links with data-ground get a
// floor under the model with a soft shadow from an overhead light (for assemblies that stand
// on the ground, such as the launch dolly). Parts with more than
// one body get a list to switch bodies on and off.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { STLLoader } from "three/addons/loaders/STLLoader.js";

const COLOUR = 0x3f7fcf;
const EDGE = 0x0d2547;
const EDGE_ANGLE = 25;

let overlay, renderer, scene, camera, controls, group, frame, token = 0;
let sun, floor;

export function buildBody(THREE_, geometry, colour) {
  const base = new THREE_.Color(colour || COLOUR);
  const edge = colour ? base.clone().multiplyScalar(0.35) : new THREE_.Color(EDGE);
  const mesh = new THREE_.Mesh(
    geometry,
    new THREE_.MeshStandardMaterial({
      color: base, roughness: 0.55, metalness: 0.05, flatShading: true,
      polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    })
  );
  const edges = new THREE_.LineSegments(
    new THREE_.EdgesGeometry(geometry, EDGE_ANGLE),
    new THREE_.LineBasicMaterial({ color: edge, transparent: true, opacity: 0.55 })
  );
  const body = new THREE_.Group();
  body.add(mesh, edges);
  return body;
}

function build() {
  overlay = document.createElement("div");
  overlay.className = "model-overlay";
  overlay.innerHTML =
    '<div class="model-dialog" role="dialog" aria-modal="true">' +
    '<div class="model-bar"><span class="model-title"></span>' +
    '<span class="model-hint">Drag to rotate, scroll to zoom</span>' +
    '<button class="model-close" aria-label="Close">&times;</button></div>' +
    '<div class="model-canvas"><p class="model-loading">Loading model…</p>' +
    '<div class="model-bodies"></div></div></div>';
  document.body.appendChild(overlay);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0xf3f4f6);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  overlay.querySelector(".model-canvas").prepend(renderer.domElement);

  scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f99, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  camera = new THREE.PerspectiveCamera(30, 1, 0.1, 10000);
  camera.add(key);
  key.position.set(1, 1, 0.5);
  scene.add(camera);
  sun = new THREE.DirectionalLight(0xffffff, 0.9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 4;
  sun.visible = false;
  scene.add(sun, sun.target);
  floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.28 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  floor.visible = false;
  scene.add(floor);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay || e.target.closest(".model-close")) close();
  });
  overlay.querySelector(".model-bodies").addEventListener("change", (e) => {
    const box = e.target.closest("input[type=checkbox]");
    if (!box || !box._node) return;
    setNode(box._node, box.checked);
    syncBoxes(box._node.root);
  });
  overlay.querySelector(".model-bodies").addEventListener("click", (e) => {
    const arrow = e.target.closest(".model-expand");
    if (!arrow) return;
    const sub = arrow.closest("li").querySelector(":scope > ul");
    sub.hidden = !sub.hidden;
    arrow.textContent = sub.hidden ? "▸" : "▾";
    arrow.setAttribute("aria-expanded", String(!sub.hidden));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) close();
  });
  window.addEventListener("resize", resize);
}

// ---- part tree ----
function slice(geometry, start, count) {
  const g = new THREE.BufferGeometry();
  for (const name of ["position", "normal"]) {
    const a = geometry.getAttribute(name);
    if (a) g.setAttribute(name, new THREE.BufferAttribute(a.array.slice(start * 9, (start + count) * 9), 3));
  }
  return g;
}

function leaves(node) {
  return node.objects.concat(...node.kids.map(leaves));
}

function setNode(node, on) {
  leaves(node).forEach((o) => { o.visible = on; });
}

function syncBoxes(root) {
  const walk = (n) => {
    const all = leaves(n);
    const shown = all.filter((o) => o.visible).length;
    if (n.box) {
      n.box.checked = shown > 0;
      n.box.indeterminate = shown > 0 && shown < all.length;
    }
    n.kids.forEach(walk);
  };
  walk(root);
}

function buildTree(manifest, objects) {
  const root = { label: "", kids: [], objects: [], color: null };
  const child = (parent, label, color) => {
    let n = parent.kids.find((k) => k.label === label);
    if (!n) { n = { label, kids: [], objects: [], color, root }; parent.kids.push(n); }
    return n;
  };
  manifest.forEach((entry, i) => {
    const top = child(root, entry.name, entry.color);
    objects[i].forEach(({ obj, component, body }) => {
      if (!component) { top.objects.push(obj); return; }
      const comp = child(top, component);
      child(comp, body).objects.push(obj);
    });
  });
  // A component with a single body needs no body level.
  const fold = (n) => {
    n.kids.forEach(fold);
    if (n.kids.length === 1 && !n.kids[0].kids.length && n !== root && n.kids[0].objects.length) {
      n.objects.push(...n.kids[0].objects);
      n.kids = [];
    }
  };
  root.kids.forEach((top) => top.kids.forEach(fold));
  return root;
}

function renderTree(node) {
  const li = document.createElement("li");
  const row = document.createElement("div");
  row.className = "model-row";
  if (node.kids.length) {
    const arrow = document.createElement("button");
    arrow.type = "button";
    arrow.className = "model-expand";
    arrow.textContent = "▸";
    arrow.setAttribute("aria-expanded", "false");
    arrow.title = "Show the parts";
    row.append(arrow);
  } else {
    const pad = document.createElement("span");
    pad.className = "model-expand-spacer";
    row.append(pad);
  }
  const label = document.createElement("label");
  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = true;
  box._node = node;
  node.box = box;
  label.append(box);
  if (node.color) {
    const sw = document.createElement("span");
    sw.className = "model-swatch";
    sw.style.background = node.color;
    label.append(sw);
  }
  label.append(document.createTextNode(" " + node.label));
  row.append(label);
  li.append(row);
  if (node.kids.length) {
    const ul = document.createElement("ul");
    ul.hidden = true;
    node.kids.forEach((k) => ul.append(renderTree(k)));
    li.append(ul);
  }
  return li;
}

function resize() {
  const box = overlay.querySelector(".model-canvas");
  renderer.setSize(box.clientWidth, box.clientHeight);
  camera.aspect = box.clientWidth / box.clientHeight;
  camera.updateProjectionMatrix();
}

function loop() {
  controls.update();
  renderer.render(scene, camera);
  frame = requestAnimationFrame(loop);
}

function close() {
  overlay.classList.remove("open");
  document.body.style.overflow = "";
  cancelAnimationFrame(frame);
}

function ground(on) {
  sun.visible = floor.visible = on;
  if (!on || !group) return;
  group.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  const box = new THREE.Box3().setFromObject(group);
  const size = box.getSize(new THREE.Vector3());
  const span = Math.max(size.x, size.z) * 1.6;
  floor.scale.set(span * 2, span * 2, 1);
  floor.position.set(0, box.min.y - size.y * 0.001, 0);
  sun.position.set(size.x * 0.3, box.max.y + size.y * 3, size.z * 0.2);
  sun.target.position.set(0, box.min.y, 0);
  const c = sun.shadow.camera;
  c.left = c.bottom = -span; c.right = c.top = span;
  c.near = 1; c.far = size.y * 6;
  c.updateProjectionMatrix();
}

async function open(folder, title, withGround) {
  if (!overlay) build();
  const mine = ++token;
  overlay.querySelector(".model-title").textContent = title;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  resize();
  if (group) { scene.remove(group); group = null; }
  if (sun) ground(false);
  const list = overlay.querySelector(".model-bodies");
  list.innerHTML = "";
  list.style.display = "none";
  const loading = overlay.querySelector(".model-loading");
  loading.textContent = "Loading model…";
  loading.style.display = "";
  cancelAnimationFrame(frame);
  loop();
  try {
    const manifest = await (await fetch(folder + "manifest.json")).json();
    const loader = new STLLoader();
    const geometries = await Promise.all(manifest.map((b) => loader.loadAsync(folder + b.file)));
    if (mine !== token) return;
    group = new THREE.Group();
    const objects = geometries.map((g, i) => {
      const entry = manifest[i];
      if (!entry.bodies) {
        const obj = buildBody(THREE, g, entry.color);
        group.add(obj);
        return [{ obj }];
      }
      return entry.bodies.map((b) => {
        const obj = buildBody(THREE, slice(g, b.start, b.count), entry.color);
        group.add(obj);
        return { obj, component: b.component, body: b.body };
      });
    });
    scene.add(group);
    ground(!!withGround);
    const size = new THREE.Box3().setFromObject(group).getSize(new THREE.Vector3()).length();
    const d = size * 1.9;
    camera.near = size / 100;
    camera.far = size * 50;
    camera.position.set(d * 0.7, d * 0.5, d * 0.5);
    camera.updateProjectionMatrix();
    controls.target.set(0, 0, 0);
    controls.update();
    const tree = buildTree(manifest, objects);
    if (tree.kids.length > 1 || (tree.kids[0] && tree.kids[0].kids.length)) {
      const title = document.createElement("strong");
      title.textContent = "Parts";
      const ul = document.createElement("ul");
      ul.className = "model-tree";
      tree.kids.forEach((k) => ul.append(renderTree(k)));
      list.append(title, ul);
      list.style.display = "";
    }
    loading.style.display = "none";
  } catch (err) {
    loading.textContent = "Couldn't load the model.";
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-model]");
  if (!link) return;
  e.preventDefault();
  open(link.dataset.model, link.dataset.title || "", "ground" in link.dataset);
});
