import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";


// step one: create the scene
const scene = new THREE.Scene();

// step two: create a mesh to the scene
// mesh is composed of material and geometry
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
const cubeMaterial = new THREE.MeshBasicMaterial({ color: "red" });
const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);

// step three: add the mesh to the scene
scene.add(cubeMesh);
// step four: initialize the camera(normal perspectiveCamera)
const camera = new THREE.PerspectiveCamera(
  30, // how wide the images are (less is more)
  window.innerWidth / window.innerHeight,
  0.1, // how close - don't go any closer than this
  1000, // how far - don't go any farther than this
);
camera.position.z = 5;

// retrieve canvas
const canvas = document.querySelector("#threejs");
// pass canvas into the renderer
// step five: create the renderer
const renderer = new THREE.WebGLRenderer({
  canvas, // antialiasing
  antialias: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);

// step six: orbit controls
// initialize
const controls = new OrbitControls(camera, canvas);
controls.enableDampling = true;
// controls.autoRotate = true;

// autoresize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// the loop for requestAnimationFrame that runs 60 times per second
const renderloop = () => {
  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(renderloop);
};

renderloop();
