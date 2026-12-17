// Click a figure link with data-model="<glb url>" to open it in a 3D viewer
// (drag to rotate, scroll or pinch to zoom, right-drag to pan). Esc or the
// close button shuts it.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

let overlay, renderer, scene, camera, controls, current, frame;

function build() {
  overlay = document.createElement("div");
  overlay.className = "model-overlay";
  overlay.innerHTML =
    '<div class="model-dialog" role="dialog" aria-modal="true">' +
    '<div class="model-bar"><span class="model-title"></span>' +
    '<span class="model-hint">Drag to rotate, scroll to zoom</span>' +
    '<button class="model-close" aria-label="Close">&times;</button></div>' +
    '<div class="model-canvas"><p class="model-loading">Loading model…</p></div></div>';
  document.body.appendChild(overlay);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0xf3f4f6);
  overlay.querySelector(".model-canvas").appendChild(renderer.domElement);

  scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f99, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  camera = new THREE.PerspectiveCamera(30, 1, 0.1, 10000);
  camera.add(key);
  key.position.set(1, 1, 0.5);
  scene.add(camera);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay || e.target.closest(".model-close")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) close();
  });
  window.addEventListener("resize", resize);
}

function resize() {
  const box = overlay.querySelector(".model-canvas");
  const w = box.clientWidth, h = box.clientHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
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

async function open(url, title) {
  if (!overlay) build();
  overlay.querySelector(".model-title").textContent = title;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  resize();
  if (current) { scene.remove(current); current = null; }
  const loading = overlay.querySelector(".model-loading");
  loading.style.display = "";
  loop();
  try {
    const gltf = await new GLTFLoader().loadAsync(url);
    const model = gltf.scene;
    model.traverse((o) => {
      if (o.isMesh) {
        o.geometry.computeVertexNormals();
        o.material = new THREE.MeshStandardMaterial({ color: 0x3f7fcf, roughness: 0.55, metalness: 0.05 });
      }
    });
    const bounds = new THREE.Box3().setFromObject(model);
    const centre = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3()).length();
    model.position.sub(centre);
    scene.add(model);
    current = model;
    const d = size * 1.9;
    camera.near = size / 100;
    camera.far = size * 50;
    camera.position.set(d * 0.7, d * 0.5, d * 0.5);
    camera.updateProjectionMatrix();
    controls.target.set(0, 0, 0);
    controls.update();
    loading.style.display = "none";
  } catch (err) {
    loading.textContent = "Couldn't load the model.";
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest("a[data-model]");
  if (!link) return;
  e.preventDefault();
  open(link.dataset.model, link.dataset.title || "");
});
