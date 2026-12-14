import * as THREE from "three";
import gsap from "gsap";

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

/**
 * Objects
 */

const mesh = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0xff0000 }),
);
mesh.position.set(0, 0, 0);
scene.add(mesh);

/**
 * Sizes
 */
const sizes = {
  width: 800,
  height: 600,
};

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
camera.position.set(0, 0, 3);
scene.add(camera);

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);

const timer = new THREE.Timer();
timer.connect(document);

gsap.to(mesh.position, {
  duration: 5,
  delay: 1,
  x: 2,
  y: 1,
  ease: "bounce",
  repeat: -1,
  yoyo: true,
});

const tick = (timestamp) => {
  timer.update(timestamp);
  const elapsedTime = timer.getElapsed();

  renderer.render(scene, camera);

  window.requestAnimationFrame(tick);
};

tick();
