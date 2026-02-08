import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// ============================================
// SCENE SETUP - Your movie set
// ============================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a1a); // Dark background

// ============================================
// CAMERA SETUP - Your viewpoint
// ============================================
const camera = new THREE.PerspectiveCamera(
  45,  // Field of view (how wide you can see)
  window.innerWidth / window.innerHeight,  // Aspect ratio
  0.1,  // Near clipping (don't render closer than this)
  1000  // Far clipping (don't render farther than this)
);
camera.position.set(5, 3, 5); // Position camera (X, Y, Z)
camera.lookAt(0, 0, 0); // Look at the center

// ============================================
// RENDERER SETUP - Your film printer
// ============================================
const canvas = document.querySelector("#canvas");
const renderer = new THREE.WebGLRenderer({ 
  canvas,
  antialias: true  // Smooth edges
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Sharp on retina
renderer.shadowMap.enabled = true; // Enable shadows
renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Soft shadows

// ============================================
// CONTROLS - Let users move the camera
// ============================================
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; // Smooth camera movement
controls.dampingFactor = 0.05;
controls.target.set(0, 0, 0); // What the camera orbits around

// ============================================
// LIGHTING - Make things visible
// ============================================
// Ambient light - soft overall lighting (like cloudy day)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

// Directional light - strong directional light (like the sun)
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 7);
directionalLight.castShadow = true; // This light creates shadows
scene.add(directionalLight);

// Configure shadow quality
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
directionalLight.shadow.camera.near = 0.5;
directionalLight.shadow.camera.far = 50;

// ============================================
// YOUR CONTENT GOES HERE

// desk
const desk = new THREE.Group();
scene.add(desk);
desk.position.set(0, 0, 0);

// materials and geometries
const material = new THREE.MeshBasicMaterial({color: 'green'});
const boxGeometry = new THREE.BoxGeometry(2, 0.5, 2);
const legGeometry = new THREE.CylinderGeometry( 0.2, 0.2, 1, 6 );

// meshes and their positions
const leg1 = new THREE.Mesh(legGeometry, material);
leg1.position.set(-0.8, 0.4, 0.6 );

const leg2 = leg1.clone();
leg2.position.set(0.8, 0.4, -0.6 );

const leg3 = leg1.clone();
leg3.position.set(0.8, 0.4, 0.6)

const leg4 = leg1.clone();
leg4.position.set(-0.8, 0.4, -0.6);

const deskMesh = new THREE.Mesh(boxGeometry, material);
deskMesh.position.set(0, 1, 0);

// add to scene
desk.add(deskMesh);
desk.add(leg1);
desk.add(leg2);
desk.add(leg3);
desk.add(leg4);

// laptop
const laptop = new THREE.Group();
laptop.position.set(0,1.3,0);
scene.add(laptop);

const keyboard = new THREE.Mesh(
  new THREE.BoxGeometry(1.2, 0.05, 0.8),
  new THREE.MeshStandardMaterial({color: 0x333333})
)

keyboard.position.y = 0.025;
laptop.add(keyboard);

const screen = new THREE.Mesh(
  new THREE.BoxGeometry(1.2, 0.8, 0.05),
  new THREE.MeshStandardMaterial({
    color: 0x1a1a1a, // Almost black
    emissive: 0x0066ff, // Glowing blue screen
    emissiveIntensity: 0.3
  })
)

screen.position.set(0, 0.4, -0.4);

laptop.add(screen);

// load texture
const textureLoader = new THREE.TextureLoader()

// ============================================
// (We'll fill this in with objects)
// laptop

// ============================================
// HELPERS (for development - remove in production)
// ============================================
const axesHelper = new THREE.AxesHelper(5);
scene.add(axesHelper);

const gridHelper = new THREE.GridHelper(10, 10);
scene.add(gridHelper);

// ============================================
// RESPONSIVE RESIZE
// ============================================
window.addEventListener('resize', () => {
  // Update camera aspect ratio
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  
  // Update renderer size
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// ============================================
// ANIMATION LOOP - The heartbeat
// ============================================
const clock = new THREE.Clock();

function animate() {
  const elapsedTime = clock.getElapsedTime();
  const deltaTime = clock.getDelta();
  
  // Update controls
  controls.update();
  
  // YOUR ANIMATIONS GO HERE
  
  // Render the scene
  renderer.render(scene, camera);
  
  // Call this function again next frame
  requestAnimationFrame(animate);
}

// Start the animation
animate();
