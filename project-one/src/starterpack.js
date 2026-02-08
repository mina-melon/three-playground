import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Pane } from "tweakpane";

// set scene
const scene = new THREE.Scene();

// create mesh
const material = new THREE.MeshPhongMaterial({
  color: "red",
  shininess: 40,
});
const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
const torusKnotGeometry = new THREE.TorusKnotGeometry(1, 0.4, 64, 8);


const boxMesh = new THREE.Mesh(boxGeometry, material);
boxMesh.position.x = -1;
const torusMesh = new THREE.Mesh(torusKnotGeometry, material);
torusMesh.position.x = 2
scene.add(boxMesh);
scene.add(torusMesh);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);
const light = new THREE.PointLight(0xffffff, 0.5);
scene.add(light);
light.position.set(5, 5, 5);

// create camera and position
const camera = new THREE.PerspectiveCamera(
  30,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.z = 5;
scene.add(camera);

// get canvas and initialize renderer
const canvas = document.querySelector("#threejs");
const renderer = new THREE.WebGLRenderer({
  canvas, // antialiasing
  antialias: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);

// initialize orbit controls
const controls = new OrbitControls(camera, canvas);
controls.enableDampling = true;

// autoresize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// loop
const renderloop = () => {
  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(renderloop);
};

renderloop();
