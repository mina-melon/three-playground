import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {Pane} from 'tweakpane';

// step one: create the scene
const scene = new THREE.Scene();

const ambientLight = new THREE.AmbientLight(0xffffff)
scene.add(ambientLight)

const light = new THREE.PointLight( 0xff0000, 1, 100 );
light.position.set( 50, 50, 50 );
scene.add( light );


// step two: create a mesh to the scene
// mesh is composed of material and geometry
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
const cubeMaterial = new THREE.MeshBasicMaterial({ color: "red" });


const torusKnotGeometry = new THREE.TorusGeometry(0.5, 0.15, 100, 16);
const material = new THREE.MeshPhongMaterial({color: 'green'});
const torusMesh = new THREE.Mesh(torusKnotGeometry, material);
material.shininess = 40;
const cubeMesh = new THREE.Mesh(cubeGeometry, material);
torusMesh.position.x = -2;



// step three: add the mesh to the scene
scene.add(cubeMesh);
scene.add(torusMesh)

const pane = new Pane();
pane.addBinding(material, 'shininess', {
  min: 0,
  max: 100, 
  step: 1
})

// const axesHelper = new THREE.AxesHelper(3);
// scene.add(axesHelper);

// step four: initialize the camera(normal perspectiveCamera)
const camera = new THREE.PerspectiveCamera(
  30, // how wide the images are (less is more)
  window.innerWidth / window.innerHeight,
  0.1, // how close - don't go any closer than this
  1000, // how far - don't go any farther than this
);

// const aspectRatio = window.innerWidth / window.innerHeight;

// // orthographic camera
// const camera = new THREE.OrthographicCamera(
//   -1 * aspectRatio, 1 * aspectRatio, 1, -1, 0.1, 1000
// )
// // move the camera back so we can see objects at origin
camera.position.z = 5;

// retrieve canvas
const canvas = document.querySelector("#threejs");
// pass canvas into the renderer
// step five: create the renderer
const renderer = new THREE.WebGLRenderer({ canvas, // antialiasing
antialias: true });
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
//initialize clock
const clock = new THREE.Clock();
// the loop for requestAnimationFrame that runs 60 times per second
const renderloop = () => {
  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(renderloop);
  const elapsedTime = clock.getElapsedTime(); // for continuous rotation
  const deltaTime = clock.getDelta(); // for speed-based
  // console.log(deltaTime);
  // cubeMesh.rotation.y += THREE.MathUtils.degToRad(deltaTime);
  // cubeMesh.rotation.y =  Math.sin(elapsedTime) * 2;
};

renderloop();

