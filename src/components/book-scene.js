import * as THREE from 'three';
// Adapted from the user's Stitch project: Interactive Fluttering Book Animation.
export function createBookScene(container, onError) {
// Three.js interactive 3D Open Book with fluttering pages, cursor reactivity, and warm library lighting
const width = container.clientWidth || window.innerWidth;
const height = container.clientHeight || window.innerHeight;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x1a1410, 0.035);

const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
camera.position.set(0, 3.2, 5.2);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
renderer.domElement.setAttribute('aria-hidden', 'true');
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.85;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.setSize(width, height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// Lighting - Soft warm cozy library ambiance
const ambientLight = new THREE.AmbientLight(0xffecd2, 0.7);
scene.add(ambientLight);

// Warm library desk lamp / candlelight key light
const lampLight = new THREE.PointLight(0xffb066, 3.5, 20, 1.2);
lampLight.position.set(2.5, 4.0, 2.5);
lampLight.castShadow = true;
lampLight.shadow.bias = -0.001;
lampLight.shadow.mapSize.width = 1024;
lampLight.shadow.mapSize.height = 1024;
scene.add(lampLight);

// Soft fill / rim light (cooler moonlight/window contrast)
const rimLight = new THREE.DirectionalLight(0xdbe4ff, 0.8);
rimLight.position.set(-4, 3, -3);
scene.add(rimLight);

// Desk / Table surface
const tableGeo = new THREE.PlaneGeometry(30, 30);
const tableMat = new THREE.MeshStandardMaterial({
  color: 0x1f1610,
  roughness: 0.85,
  metalness: 0.1
});
const table = new THREE.Mesh(tableGeo, tableMat);
table.rotation.x = -Math.PI / 2;
table.position.y = -0.05;
table.receiveShadow = true;
scene.add(table);

// Warm subtle dust motes floating in light
const particleCount = 200;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount * 3; i += 3) {
  pPos[i] = (Math.random() - 0.5) * 6;
  pPos[i + 1] = Math.random() * 4;
  pPos[i + 2] = (Math.random() - 0.5) * 6;
}
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const pMat = new THREE.PointsMaterial({
  color: 0xffd29d,
  size: 0.035,
  transparent: true,
  opacity: 0.55,
  blending: THREE.AdditiveBlending
});
const particles = new THREE.Points(pGeo, pMat);
scene.add(particles);

// Book Container
const bookGroup = new THREE.Group();
scene.add(bookGroup);

// Book Cover / Spine (Leather brown / burgundy)
const coverMat = new THREE.MeshStandardMaterial({
  color: 0x3d1717,
  roughness: 0.65,
  metalness: 0.15
});

// Left Cover
const leftCoverGeo = new THREE.BoxGeometry(2.1, 0.05, 3.0);
leftCoverGeo.translate(-1.05, -0.025, 0);
const leftCover = new THREE.Mesh(leftCoverGeo, coverMat);
leftCover.rotation.z = 0.08;
bookGroup.add(leftCover);

// Right Cover
const rightCoverGeo = new THREE.BoxGeometry(2.1, 0.05, 3.0);
rightCoverGeo.translate(1.05, -0.025, 0);
const rightCover = new THREE.Mesh(rightCoverGeo, coverMat);
rightCover.rotation.z = -0.08;
bookGroup.add(rightCover);

// Spine
const spineGeo = new THREE.CylinderGeometry(0.12, 0.12, 3.0, 16, 1, false, Math.PI, Math.PI);
const spine = new THREE.Mesh(spineGeo, coverMat);
spine.rotation.x = Math.PI / 2;
spine.position.y = -0.03;
bookGroup.add(spine);

// Page base blocks (stacked page rims)
const blockMat = new THREE.MeshStandardMaterial({
  color: 0xe8dcbe,
  roughness: 0.9,
  metalness: 0.05
});
const leftBlockGeo = new THREE.BoxGeometry(1.95, 0.16, 2.85);
leftBlockGeo.translate(-0.98, 0.08, 0);
const leftBlock = new THREE.Mesh(leftBlockGeo, blockMat);
leftBlock.rotation.z = 0.06;
leftBlock.castShadow = true;
leftBlock.receiveShadow = true;
bookGroup.add(leftBlock);

const rightBlockGeo = new THREE.BoxGeometry(1.95, 0.16, 2.85);
rightBlockGeo.translate(0.98, 0.08, 0);
const rightBlock = new THREE.Mesh(rightBlockGeo, blockMat);
rightBlock.rotation.z = -0.06;
rightBlock.castShadow = true;
rightBlock.receiveShadow = true;
bookGroup.add(rightBlock);

// Helper canvas texture for parchment page text
function createParchmentTexture(titleText, paragraphLines) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  // Parchment tone
  ctx.fillStyle = '#f6edd9';
  ctx.fillRect(0, 0, 512, 768);

  // Subtle paper grain vignette
  const grad = ctx.createRadialGradient(256, 384, 150, 256, 384, 380);
  grad.addColorStop(0, 'rgba(255,255,255,0.2)');
  grad.addColorStop(1, 'rgba(180,150,110,0.3)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 768);

  // Margin border
  ctx.strokeStyle = 'rgba(140, 110, 80, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(32, 32, 448, 704);

  // Header
  ctx.fillStyle = '#4a3728';
  ctx.font = 'italic bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(titleText, 256, 90);

  // Divider
  ctx.beginPath();
  ctx.moveTo(120, 110);
  ctx.lineTo(392, 110);
  ctx.strokeStyle = 'rgba(140, 110, 80, 0.5)';
  ctx.stroke();

  // Lines
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#3d2e24';
  let y = 150;
  for (const line of paragraphLines) {
    ctx.fillText(line, 55, y);
    y += 28;
  }

  // Page number
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7a624f';
  ctx.fillText('— 142 —', 256, 700);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4; texture.encoding = THREE.sRGBEncoding;
  return texture;
}

const leftTexture = createParchmentTexture('THE ART OF DISCOVERY', [
  'In the silence of the archival chambers, the ancient',
  'tomes guarded secrets woven in silver thread. The',
  'parchment hummed with faint currents of unspent',
  'enchantments, breathing gently in resonance with',
  'unseen tides.',
  '',
  'Every turn of the leaf revealed forgotten scripts',
  'and constellations once revered by seekers of dawn.',
  'Light danced softly across the aged ink, casting',
  'gilded reflections upon the mahogany desk.',
  '',
  'Listen closely: the wind speaks through the pages...'
]);

const rightTexture = createParchmentTexture('IDEAS INTO POSSIBILITY', [
  '“Look upon the celestial sphere not with haste,',
  'but with the quiet patience of an unhurried reader.”',
  'So wrote the master archivist beneath the flicker of',
  'sweet tallow lamps.',
  '',
  'A sudden breeze stirred through the clerestory,',
  'lifting the fine edges of vellum as though an unseen',
  'hand were eager to read ahead into tomorrow.',
  '',
  'The soft murmur of velvet draperies and distant',
  'footsteps faded into reverie, leaving only the',
  'rustle of turning leaves.'
]);

// Dynamic Fluttering Pages using segmented PlaneGeometry
const pageSegmentsX = 24;
const pageSegmentsY = 16;
const pageWidth = 1.9;
const pageHeight = 2.8;

const pages = [];

// Create Left Fluttering Layers
for (let i = 0; i < 4; i++) {
  const geo = new THREE.PlaneGeometry(pageWidth, pageHeight, pageSegmentsX, pageSegmentsY);
  geo.translate(-pageWidth / 2, 0, 0); // Origin at spine x = 0
  const mat = new THREE.MeshStandardMaterial({
    map: i === 3 ? leftTexture : null,
    color: i === 3 ? 0xffffff : 0xf4edd8,
    roughness: 0.75,
    metalness: 0.05,
    side: THREE.DoubleSide
  });
  const pageMesh = new THREE.Mesh(geo, mat);
  pageMesh.rotation.x = -Math.PI / 2;
  pageMesh.position.y = 0.22 + i * 0.028;
  pageMesh.castShadow = true;
  pageMesh.receiveShadow = true;
  bookGroup.add(pageMesh);

  pages.push({
    mesh: pageMesh,
    side: 'left',
    layerIndex: i,
    baseY: 0.22 + i * 0.028,
    baseRotZ: 0.05,
    origPos: geo.attributes.position.clone()
  });
}

// Create Right Fluttering Layers
for (let i = 0; i < 4; i++) {
  const geo = new THREE.PlaneGeometry(pageWidth, pageHeight, pageSegmentsX, pageSegmentsY);
  geo.translate(pageWidth / 2, 0, 0); // Origin at spine x = 0
  const mat = new THREE.MeshStandardMaterial({
    map: i === 3 ? rightTexture : null,
    color: i === 3 ? 0xffffff : 0xf5eedb,
    roughness: 0.75,
    metalness: 0.05,
    side: THREE.DoubleSide
  });
  const pageMesh = new THREE.Mesh(geo, mat);
  pageMesh.rotation.x = -Math.PI / 2;
  pageMesh.position.y = 0.22 + i * 0.028;
  pageMesh.castShadow = true;
  pageMesh.receiveShadow = true;
  bookGroup.add(pageMesh);

  pages.push({
    mesh: pageMesh,
    side: 'right',
    layerIndex: i,
    baseY: 0.22 + i * 0.028,
    baseRotZ: -0.05,
    origPos: geo.attributes.position.clone()
  });
}

// Floating loose bookmarks / ribbon
const ribbonCurve = new THREE.CubicBezierCurve3(
  new THREE.Vector3(0, 0.15, -1.4),
  new THREE.Vector3(0.3, 0.35, -0.6),
  new THREE.Vector3(0.5, 0.15, 0.8),
  new THREE.Vector3(0.8, 0.02, 1.8)
);
const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 32, 0.025, 8, false);
const ribbonMat = new THREE.MeshStandardMaterial({
  color: 0x932121,
  roughness: 0.4,
  metalness: 0.2
});
const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
bookGroup.add(ribbon);

// Enchanted folios drifting around the open book.
const floatingPages = [];
const floatingPageColors = [0xf5e8c8, 0xe8d5ad, 0xfff3d3, 0xdcc395];
for (let i = 0; i < 9; i += 1) {
  const width = 0.48 + (i % 3) * 0.08;
  const height = 0.7 + (i % 2) * 0.12;
  const geo = new THREE.PlaneGeometry(width, height, 8, 6);
  const mat = new THREE.MeshStandardMaterial({
    color: floatingPageColors[i % floatingPageColors.length],
    roughness: 0.9,
    metalness: 0,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  scene.add(mesh);
  floatingPages.push({
    mesh,
    baseAngle: (i / 9) * Math.PI * 2 + Math.random() * 0.35,
    radius: 2.3 + Math.random() * 1.35,
    height: 1.2 + Math.random() * 2.25,
    speed: 0.055 + Math.random() * 0.035,
    phase: Math.random() * Math.PI * 2,
    flutter: 0.16 + Math.random() * 0.09
  });
}

// Mouse and camera interaction state
let targetMouseX = 0;
let targetMouseY = 0;
let currentMouseX = 0;
let currentMouseY = 0;
let mouseSpeed = 0;
let lastMouseX = 0;
let lastMouseY = 0;

const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = motionQuery.matches;
let disposed = false;
let frame = 0;
let elapsedTime = 0;
let previousTime = 0;
let viewScale = 1;
const resetPointer = () => { targetMouseX = 0; targetMouseY = 0; };
const move = (event) => {
  if (reducedMotion) return;
  targetMouseX = event.clientX / window.innerWidth * 2 - 1;
  targetMouseY = 1 - event.clientY / window.innerHeight * 2;
};
window.addEventListener('pointermove', move, { passive: true });
document.documentElement.addEventListener('pointerleave', resetPointer);
window.addEventListener('blur', resetPointer);
function handleResize() {
  const w = container.clientWidth || window.innerWidth;
  const h = container.clientHeight || window.innerHeight;
  camera.aspect = w / h;
  viewScale = Math.max(1.12, 1.05 / camera.aspect);
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  if (reducedMotion) animate(performance.now());
}
const resizeObserver = new ResizeObserver(handleResize);
resizeObserver.observe(container);
function animate(now = performance.now()) {
  cancelAnimationFrame(frame);
  if (disposed || document.hidden) return;
  const dt = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0;
  previousTime = now;
  if (!reducedMotion) elapsedTime += dt;
  const smoothing = reducedMotion ? 1 : 1 - Math.exp(-3 * dt);
  currentMouseX += (targetMouseX - currentMouseX) * smoothing;
  currentMouseY += (targetMouseY - currentMouseY) * smoothing;
  const dx = targetMouseX - lastMouseX;
  const dy = targetMouseY - lastMouseY;
  const instantSpeed = Math.sqrt(dx * dx + dy * dy);
  mouseSpeed += (instantSpeed - mouseSpeed) * 0.1;
  lastMouseX = targetMouseX;
  lastMouseY = targetMouseY;

  // Slow dynamic camera pan following cursor
  camera.position.x = currentMouseX * 0.85;
  camera.position.y = (3.2 + currentMouseY * 0.4) * viewScale;
  camera.position.z = (5.2 - currentMouseY * 0.3) * viewScale;
  camera.lookAt(currentMouseX * 0.3, 0.45, 0);

  // Subtle book tilt towards cursor
  bookGroup.rotation.y = currentMouseX * 0.18;
  bookGroup.rotation.x = -currentMouseY * 0.12;

  // Lamp subtle flicker like real candlelight
  lampLight.intensity = 1.4 + Math.sin(elapsedTime * 8) * 0.15 + Math.sin(elapsedTime * 2.3) * 0.2;
  lampLight.position.x = 2.5 + Math.sin(elapsedTime * 0.8) * 0.1;

  // Drift dust particles
  const positions = particles.geometry.attributes.position.array;
  for (let i = 1; i < particleCount * 3; i += 3) {
    if (!reducedMotion) positions[i] += (Math.sin(elapsedTime + i) * 0.002 - 0.0008) * dt * 60;
    if (positions[i] < 0) positions[i] = 4;
  }
  particles.geometry.attributes.position.needsUpdate = true;

  // Deform fluttering pages
  pages.forEach((p) => {
    const posAttr = p.mesh.geometry.attributes.position;
    const orig = p.origPos;
    const isLeft = p.side === 'left';
    const layer = p.layerIndex;

    // Interaction factor based on mouse position relative to left/right page
    const cursorSideInfluence = isLeft ? Math.max(0, -currentMouseX) : Math.max(0, currentMouseX);
    const breezeIntensity = 0.035 + (layer * 0.02) + (cursorSideInfluence * 0.08) + (mouseSpeed * 0.15);

    for (let j = 0; j < posAttr.count; j++) {
      const ox = orig.getX(j);
      const oy = orig.getY(j);

      // Distance from spine (0 at spine, 1 at outer edge)
      const distFromSpine = Math.abs(ox) / pageWidth;
      const wavePhase = elapsedTime * 3.5 + distFromSpine * 4.0 + (layer * 0.8) + (oy * 0.5);

      // Primary lift & secondary ripple flutter
      const lift = Math.sin(wavePhase) * breezeIntensity * Math.pow(distFromSpine, 1.8);
      const ripple = Math.cos(wavePhase * 1.8 + elapsedTime) * 0.015 * distFromSpine;

      // Cursor push effect when hovering close
      const cursorReaction = Math.sin(distFromSpine * Math.PI) * (currentMouseY * 0.04) * (isLeft ? -currentMouseX : currentMouseX);

      posAttr.setZ(j, (0.10 + layer * 0.045) * distFromSpine + lift * 0.5 + ripple * 0.4 + cursorReaction);
    }
    posAttr.needsUpdate = true;
    p.mesh.geometry.computeVertexNormals();

    // Subtle page rotational flutter
    const flutterRot = Math.sin(elapsedTime * 3.0 + layer * 1.2) * 0.025 * (layer + 1) * (1 + cursorSideInfluence * 1.5);
    p.mesh.rotation.z = 0;
  });

  floatingPages.forEach((page, index) => {
    const angle = page.baseAngle + elapsedTime * page.speed + currentMouseX * 0.18;
    const radius = page.radius + Math.sin(elapsedTime * 0.45 + page.phase) * 0.18;
    page.mesh.position.set(
      Math.cos(angle) * radius + currentMouseX * 0.25,
      page.height + Math.sin(elapsedTime * 0.7 + page.phase) * 0.32 + currentMouseY * 0.2,
      Math.sin(angle) * radius * 0.62
    );
    page.mesh.rotation.y = -angle + Math.PI / 2;
    page.mesh.rotation.x = Math.sin(elapsedTime * 1.4 + page.phase) * page.flutter;
    page.mesh.rotation.z = Math.cos(elapsedTime * 1.1 + index) * 0.25;
  });

  renderer.render(scene, camera);
  if (!reducedMotion) frame = requestAnimationFrame(animate);
}

function resumeRendering() {
  cancelAnimationFrame(frame);
  previousTime = 0;
  if (!document.hidden) animate();
}
function motionChanged() {
  reducedMotion = motionQuery.matches;
  resetPointer();
  resumeRendering();
}
function contextLost(event) {
  event.preventDefault();
  cancelAnimationFrame(frame);
  onError();
}
document.addEventListener('visibilitychange', resumeRendering);
motionQuery.addEventListener('change', motionChanged);
renderer.domElement.addEventListener('webglcontextlost', contextLost);
handleResize();
animate();
return () => {
  disposed = true;
  cancelAnimationFrame(frame);
  resizeObserver.disconnect();
  window.removeEventListener('pointermove', move);
  window.removeEventListener('blur', resetPointer);
  document.documentElement.removeEventListener('pointerleave', resetPointer);
  document.removeEventListener('visibilitychange', resumeRendering);
  motionQuery.removeEventListener('change', motionChanged);
  renderer.domElement.removeEventListener('webglcontextlost', contextLost);
  const materials = new Set();
  scene.traverse((object) => {
    object.geometry?.dispose();
    if (object.material) materials.add(object.material);
  });
  materials.forEach((material) => { material.map?.dispose(); material.dispose(); });
  lampLight.shadow.map?.dispose();
  renderer.dispose();
  renderer.forceContextLoss();
  renderer.domElement.remove();
};
}

