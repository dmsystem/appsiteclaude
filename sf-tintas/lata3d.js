// Lata de tinta S&F em 3D, modelada só com código (abordagem img2threejs:
// blockout -> estrutura -> forma -> material -> luz -> interação).
// Referência: o selo da S&F (lata/rolo, azul-marinho e dourado). É uma reconstrução estilizada.
import * as THREE from './vendor/three.module.min.js';

const stage = document.getElementById('stage');
const canvas = document.getElementById('can3d');
const gsap = window.gsap;

function ok() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}
if (!stage || !canvas || !ok()) { stage && stage.classList.add('nogl'); }
else build();

function build() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 1.9, 8.2);
  camera.lookAt(0, 0.15, 0);

  // Luz: céu/chão, luz principal quente, contra-luz azul (paleta do logo)
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x0b1f4b, 1.1));
  const key = new THREE.DirectionalLight(0xfff1d6, 2.6);
  key.position.set(3, 5, 4); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x5b9bff, 2.2); rim.position.set(-4, 2, -3); scene.add(rim);
  const fill = new THREE.PointLight(0xe2b04a, 6, 10); fill.position.set(-2.5, -0.5, 3); scene.add(fill);

  const paint = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--wall').trim() || '#e8452c');

  // Rótulo desenhado em canvas: faixa na cor escolhida + marca
  const lc = document.createElement('canvas'); lc.width = 1024; lc.height = 512;
  const tex = new THREE.CanvasTexture(lc); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  function drawLabel() {
    const g = lc.getContext('2d'), hex = '#' + paint.getHexString();
    g.fillStyle = '#0b1f4b'; g.fillRect(0, 0, 1024, 512);
    g.fillStyle = hex; g.fillRect(0, 300, 1024, 212);
    g.fillStyle = '#e2b04a'; g.fillRect(0, 286, 1024, 14);
    for (const x of [256, 768]) {
      g.textAlign = 'center'; g.fillStyle = '#e2b04a';
      g.font = '900 150px Archivo, Arial Black, sans-serif'; g.fillText('S&F', x, 190);
      g.font = '800 54px Archivo, Arial, sans-serif'; g.fillStyle = '#ffffff'; g.fillText('T I N T A S', x, 262);
    }
    tex.needsUpdate = true;
  }
  drawLabel();

  const can = new THREE.Group(); scene.add(can);
  const steel = new THREE.MeshStandardMaterial({ color: 0xc9ced8, metalness: 0.95, roughness: 0.28 });
  const paintMat = new THREE.MeshPhysicalMaterial({ color: paint, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08 });
  const H = 1.5, R = 1;

  // Corpo metálico + rótulo
  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 96, 1, true), steel);
  body.castShadow = true; can.add(body);
  const label = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.006, R + 0.006, H * 0.72, 96, 1, true),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.1 }));
  label.position.y = -0.04; can.add(label);
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(R, 64), steel); bottom.rotation.x = Math.PI / 2; bottom.position.y = -H / 2; can.add(bottom);

  // Frisos (anéis) e borda aberta
  for (const y of [H / 2, -H / 2, H * 0.36 + 0.02, -H * 0.36 - 0.1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R + 0.012, 0.035, 12, 96), steel);
    ring.rotation.x = Math.PI / 2; ring.position.y = y; ring.castShadow = true; can.add(ring);
  }
  // Tinta dentro da lata (aberta)
  const surf = new THREE.Mesh(new THREE.CircleGeometry(R - 0.03, 64), paintMat);
  surf.rotation.x = -Math.PI / 2; surf.position.y = H / 2 - 0.08; can.add(surf);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.02, R - 0.02, 0.08, 64, 1, true), new THREE.MeshStandardMaterial({ color: 0x9aa1ad, metalness: 0.9, roughness: 0.35, side: THREE.BackSide }));
  inner.position.y = H / 2 - 0.04; can.add(inner);

  // Escorridos de tinta pela lateral
  const drips = [[0.35, 0.42], [0.62, 0.7], [0.95, 0.3], [1.6, 0.55], [2.1, 0.25], [-0.25, 0.5]];
  for (const [a, len] of drips) {
    const r = 0.03 + Math.random() * 0.015;
    const d = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 12), paintMat);
    d.position.set(Math.sin(a) * (R + 0.015), H / 2 - len / 2 - r - 0.03, Math.cos(a) * (R + 0.015));
    d.castShadow = true; can.add(d);
  }
  const lip = new THREE.Mesh(new THREE.TorusGeometry(R + 0.005, 0.05, 10, 96, Math.PI * 1.1), paintMat);
  lip.rotation.set(Math.PI / 2, 0, -0.6); lip.position.y = H / 2 + 0.01; can.add(lip);

  // Alça de arame com orelhas
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-R - 0.06, H * 0.3, 0), new THREE.Vector3(-R * 0.98, H * 0.85, -0.3),
    new THREE.Vector3(0, H * 1.2, -0.75), new THREE.Vector3(R * 0.98, H * 0.85, -0.3), new THREE.Vector3(R + 0.06, H * 0.3, 0)]);
  const handle = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.03, 10), steel); handle.castShadow = true; can.add(handle);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 24), steel);
    ear.rotation.z = Math.PI / 2; ear.position.set(s * (R + 0.03), H * 0.3, 0); can.add(ear);
  }

  // Tampa encostada, com tinta na face de baixo
  const lid = new THREE.Group();
  const lidTop = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.04, R + 0.04, 0.07, 64), steel); lidTop.castShadow = true; lid.add(lidTop);
  const lidPaint = new THREE.Mesh(new THREE.CircleGeometry(R - 0.05, 48), paintMat); lidPaint.rotation.x = Math.PI / 2; lidPaint.position.y = -0.04; lid.add(lidPaint);
  lid.scale.setScalar(0.72); lid.position.set(1.45, -0.05, -0.75); lid.rotation.set(-Math.PI / 2 + 0.35, -0.55, 0); scene.add(lid);

  // Rolo de pintura (o do selo)
  const roller = new THREE.Group();
  const nap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.05, 32), paintMat); nap.rotation.z = Math.PI / 2; nap.castShadow = true; roller.add(nap);
  const rframe = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.55, 0, 0), new THREE.Vector3(0.72, 0, 0), new THREE.Vector3(0.72, -0.35, 0), new THREE.Vector3(0.2, -0.45, 0), new THREE.Vector3(0.05, -0.7, 0)]), 32, 0.025, 8), steel);
  roller.add(rframe);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.7, 20), new THREE.MeshStandardMaterial({ color: 0xe8452c, roughness: 0.5 }));
  grip.position.set(0.02, -1.0, 0); roller.add(grip);
  roller.position.set(-1.55, 0.5, 0.6); roller.rotation.set(0.2, 0.4, -0.55); scene.add(roller);

  // Chão que recebe sombra
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.35 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -H / 2 - 0.01; ground.receiveShadow = true; scene.add(ground);

  can.rotation.y = -0.5;
  const tilt = { x: 0, y: 0 }, base = { spin: 0 };

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.z = w / h < 0.9 ? 9.4 : 8.2; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage); resize();

  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(stage);

  let t0 = performance.now();
  function frame() {
    if (visible) {
      const t = (performance.now() - t0) / 1000;
      const bob = reduce ? 0 : Math.sin(t * 1.2) * 0.06;
      can.position.y = bob;
      can.rotation.y = -0.5 + base.spin + tilt.y;
      can.rotation.x = tilt.x;
      roller.position.y = 0.5 + (reduce ? 0 : Math.sin(t * 1.2 + 1.4) * 0.08);
      roller.rotation.y = 0.4 + tilt.y * 0.6;
      renderer.render(scene, camera);
    }
  }
  if (gsap) gsap.ticker.add(frame); else renderer.setAnimationLoop(frame);

  if (gsap && !reduce) {
    // Mouse: valores atualizados com quickTo (gsap-performance), com leve atraso que dá sensação de mola
    const qx = gsap.quickTo(tilt, 'x', { duration: 0.8, ease: 'power3' });
    const qy = gsap.quickTo(tilt, 'y', { duration: 0.8, ease: 'power3' });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.addEventListener('pointermove', e => {
        qy((e.clientX / innerWidth - 0.5) * 0.7);
        qx((e.clientY / innerHeight - 0.5) * 0.18);
      });
    }
    // Entrada única: a lata gira chegando (lead), o resto já está lá
    gsap.from(base, { spin: -Math.PI * 1.2, duration: 1.6, ease: 'expo.out', delay: 0.15 });
    gsap.from(can.scale, { x: 0.85, y: 0.85, z: 0.85, duration: 1.2, ease: 'expo.out', delay: 0.15 });
    // Rolagem: a lata dá meia-volta enquanto o topo sai da tela
    if (window.ScrollTrigger) {
      gsap.to(base, { spin: '+=' + Math.PI * 0.9, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    }
  }

  // Troca de cor: transição suave da tinta e do rótulo
  window.addEventListener('wallcolor', e => {
    const target = new THREE.Color(e.detail);
    if (!gsap || reduce) { paint.copy(target); paintMat.color.copy(paint); drawLabel(); return; }
    gsap.to(paint, { r: target.r, g: target.g, b: target.b, duration: 0.5, ease: 'power2.out', overwrite: 'auto',
      onUpdate: () => { paintMat.color.copy(paint); drawLabel(); } });
    if (!reduce) gsap.fromTo(can.rotation, { z: 0 }, { z: 0.06, duration: 0.12, yoyo: true, repeat: 1, ease: 'power1.inOut' });
  });
  document.fonts && document.fonts.ready.then(drawLabel);
  stage.classList.add('ready');
}
