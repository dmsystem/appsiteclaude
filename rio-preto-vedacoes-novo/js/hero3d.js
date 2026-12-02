import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const stage = document.getElementById('stage');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

try {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 8.2);

  // Luzes: chave branca + contraluz azul da marca
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);
  scene.add(new THREE.HemisphereLight(0xdfefff, 0x0a1f3d, 1.2));
  const rim = new THREE.PointLight(0x22a0d2, 40, 20); rim.position.set(-3, -1.5, 2); scene.add(rim);
  const rim2 = new THREE.PointLight(0x5cc8ff, 25, 20); rim2.position.set(3, -2, -2); scene.add(rim2);

  const root = new THREE.Group(); scene.add(root);

  // Materiais
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xf2f5f8, metalness: 1, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 2.6 });
  const rubberBlue = new THREE.MeshPhysicalMaterial({ color: 0x1580be, metalness: 0, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.5, sheen: 0.4, sheenColor: new THREE.Color(0x5cc8ff) });
  const rubberDeep = new THREE.MeshPhysicalMaterial({ color: 0x0f4f8f, metalness: 0, roughness: 0.5, clearcoat: 0.2 });
  const rubberDark = new THREE.MeshPhysicalMaterial({ color: 0x0d1a2c, metalness: 0.1, roughness: 0.55, clearcoat: 0.3 });

  // O-ring cromado (o "o" do logo)
  const big = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.34, 64, 160), chrome);
  big.rotation.set(0.5, -0.35, 0);
  root.add(big);

  // O-ring azul atravessado
  const blue = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.17, 64, 180), rubberBlue);
  blue.rotation.set(1.35, 0.4, 0.2);
  root.add(blue);

  // Retentor: perfil girado (carcaça + lábio) e mola cromada
  const prof = [[0.62,-0.22],[0.78,-0.22],[0.8,-0.18],[0.8,0.2],[0.76,0.24],[0.7,0.24],[0.7,-0.12],[0.6,-0.08],[0.5,0.02],[0.46,0.16],[0.5,0.2],[0.56,0.18],[0.6,0.06],[0.62,-0.22]].map(([x,y]) => new THREE.Vector2(x, y));
  const seal = new THREE.Group();
  seal.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 160), rubberDark));
  const spring = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.028, 12, 160), chrome); spring.position.y = 0.1; spring.rotation.x = Math.PI / 2; seal.add(spring);
  const caseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.805, 0.805, 0.42, 160, 1, true), chrome); seal.add(caseRing);
  seal.position.set(1.75, -1.45, -0.6); seal.rotation.set(1.1, 0.2, -0.4); seal.scale.setScalar(0.95);
  root.add(seal);

  // Anéis pequenos orbitando
  const smalls = [];
  const sGeo = new THREE.TorusGeometry(0.16, 0.055, 24, 64);
  const mats = [rubberBlue, rubberDeep, chrome];
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Mesh(sGeo, mats[i % 3]);
    const a = (i / 9) * Math.PI * 2, r = 2.3 + (i % 3) * 0.35;
    m.userData = { a, r, y: (Math.random() - 0.5) * 2.4, s: 0.15 + Math.random() * 0.2, spin: (Math.random() - 0.5) * 2 };
    m.scale.setScalar(0.7 + Math.random() * 0.8);
    root.add(m); smalls.push(m);
  }

  // Tamanho
  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(stage); resize();

  // Interação: ponteiro + rolagem
  const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  addEventListener('pointermove', e => { target.x = (e.clientX / innerWidth - 0.5) * 2; target.y = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });

  let visible = true, running = false, t0 = performance.now();
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); }, { threshold: 0 });
  io.observe(stage);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });

  const frame = now => {
    const t = (now - t0) / 1000;
    const speed = reduce ? 0 : 1;
    cur.x += (target.x - cur.x) * 0.05; cur.y += (target.y - cur.y) * 0.05;
    const sc = Math.min(scrollY / innerHeight, 1.5);
    root.rotation.y = cur.x * 0.35 + sc * 0.9;
    root.rotation.x = cur.y * 0.25 + sc * 0.3;
    root.position.y = sc * 0.6;
    big.rotation.z = t * 0.25 * speed;
    blue.rotation.z = -t * 0.4 * speed;
    blue.rotation.x = 1.35 + Math.sin(t * 0.6) * 0.15 * speed;
    seal.rotation.z = -0.4 + t * 0.3 * speed;
    seal.position.y = -1.45 + Math.sin(t * 0.9) * 0.08 * speed;
    for (const m of smalls) {
      const u = m.userData, a = u.a + t * u.s * speed;
      m.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 0.7 + u.a) * 0.15 * speed, Math.sin(a) * u.r * 0.6 - 0.5);
      m.rotation.x = t * u.spin * speed; m.rotation.y = t * u.spin * 0.7 * speed;
    }
    const iv = window.rpvIntro ? window.rpvIntro.v : 1;
    root.scale.setScalar((stage.clientWidth < 420 ? 0.85 : 1) * Math.max(iv, 0.001));
    root.rotation.y += (1 - iv) * 2.5;
    renderer.render(scene, camera);
    if (visible && !document.hidden && !reduce) requestAnimationFrame(frame); else running = false;
  };
  function start() { if (running) return; running = true; requestAnimationFrame(frame); }
  if (reduce) addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true });
  start();
  stage.classList.add('ready');
} catch (err) {
  console.warn('WebGL indisponível, usando ilustração estática.', err);
}
