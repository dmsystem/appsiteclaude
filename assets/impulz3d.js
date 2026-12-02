// ImpulzAI · modelos 3D procedurais por nicho (feitos só com código, no estilo img2threejs:
// blockout -> estrutura -> forma -> material -> luz -> interação -> otimização).
// Uso: <canvas data-model="oficina|odonto|odontoped|fisio|estetica"> dentro de .stage
import * as THREE from 'three';
import { RoomEnvironment } from '/assets/vendor/RoomEnvironment.js';

const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#888';
const lathe = (pts, seg = 96) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);

// ---------- Oficina: roda esportiva (pneu + aro de 10 raios + disco + pinça) ----------
function wheel(ac) {
  const g = new THREE.Group();
  const rubber = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: .88, metalness: 0 });
  const tire = new THREE.Mesh(lathe([[.80,-.27],[.9,-.31],[1.2,-.31],[1.29,-.26],[1.33,-.14],[1.345,0],[1.33,.14],[1.29,.26],[1.2,.31],[.9,.31],[.80,.27]]), rubber);
  g.add(tire);
  // banda de rodagem
  const tread = new THREE.InstancedMesh(new THREE.BoxGeometry(.035, .5, .07), rubber, 84);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < 84; i++) {
    const a = i / 84 * Math.PI * 2;
    q.setFromEuler(new THREE.Euler(0, -a, (i % 2 ? .45 : -.45)));
    m.compose(new THREE.Vector3(Math.cos(a) * 1.338, 0, Math.sin(a) * 1.338), q, s);
    tread.setMatrixAt(i, m);
  }
  g.add(tread);
  // aro
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xd5dae1, metalness: 1, roughness: .22, clearcoat: .6, clearcoatRoughness: .15 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2b2f36, metalness: .9, roughness: .35 });
  g.add(new THREE.Mesh(lathe([[.79,-.25],[.76,-.2],[.76,.2],[.82,.25],[.84,.28],[.79,.29]]), chrome));
  const spoke = new THREE.BoxGeometry(.58, .08, .075);
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2 + (i % 2 ? .13 : -.13) * 0;
    const sp = new THREE.Mesh(spoke, chrome);
    const r = .5, pair = Math.floor(i / 2) * (Math.PI * 2 / 5) + (i % 2 ? .16 : -.16);
    sp.position.set(Math.cos(pair) * r, .2, Math.sin(pair) * r);
    sp.rotation.y = -pair;
    sp.rotation.x = .12;
    g.add(sp);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(.25, .27, .16, 48), chrome); hub.position.y = .2; g.add(hub);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .05, 40), new THREE.MeshPhysicalMaterial({ color: ac, metalness: .4, roughness: .25, clearcoat: 1 }));
  cap.position.y = .29; g.add(cap);
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 + Math.PI / 5;
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .07, 6), dark);
    nut.position.set(Math.cos(a) * .17, .3, Math.sin(a) * .17); g.add(nut);
  }
  // disco ventilado + pinça na cor da marca
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(.64, .64, .05, 64), new THREE.MeshStandardMaterial({ color: 0x4a4f57, metalness: .7, roughness: .6 }));
  disc.position.y = -.02; g.add(disc);
  const cal = new THREE.Mesh(new THREE.TorusGeometry(.6, .085, 14, 40, 1.1), new THREE.MeshPhysicalMaterial({ color: ac, roughness: .3, clearcoat: 1, clearcoatRoughness: .1 }));
  cal.rotation.x = Math.PI / 2; cal.rotation.z = 2.1; cal.position.y = .06; g.add(cal);
  g.rotation.x = Math.PI / 2;                     // face para a câmera
  const w = new THREE.Group(); w.add(g); w.rotation.y = -.45; w.rotation.x = .1;
  w.userData.spin = g;                            // gira no próprio eixo
  return w;
}

// ---------- Odonto: dente molar (coroa com cúspides + duas raízes) ----------
function tooth(ac, ac2, kids) {
  const g = new THREE.Group();
  const enamel = new THREE.MeshPhysicalMaterial({ color: 0xfbfdff, roughness: .16, clearcoat: 1, clearcoatRoughness: .06, sheen: .4, sheenColor: new THREE.Color(ac2), transmission: .05, thickness: .6 });
  const crown = new THREE.SphereGeometry(1, 96, 64), p = crown.attributes.position, v = new THREE.Vector3();
  const cusps = [[.42,.42],[-.42,.42],[.42,-.42],[-.42,-.42]];
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let y = v.y * .78;
    if (v.y > 0) { let c = 0; for (const [cx, cz] of cusps) c += Math.exp(-((v.x - cx) ** 2 + (v.z - cz) ** 2) / .09); y += .2 * c * v.y - .12 * Math.exp(-(v.x * v.x + v.z * v.z) / .05) * v.y; }
    const waist = v.y < 0 ? 1 - .14 * (-v.y) : 1;
    p.setXYZ(i, v.x * 1.02 * waist, y, v.z * .92 * waist);
  }
  crown.computeVertexNormals();
  g.add(new THREE.Mesh(crown, enamel));
  const root = lathe([[0,-1.55],[.1,-1.5],[.2,-1.2],[.3,-.7],[.38,-.25],[.42,0]], 48);
  for (const sx of [-1, 1]) { const r = new THREE.Mesh(root, enamel); r.position.set(sx * .4, -.45, 0); r.rotation.z = sx * .14; g.add(r); }
  // anel de brilho e faíscas
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, .018, 12, 160), new THREE.MeshBasicMaterial({ color: ac, transparent: true, opacity: .85 }));
  ring.rotation.x = 1.25; ring.rotation.y = .3; g.add(ring);
  const spark = kids ? new THREE.OctahedronGeometry(.11) : new THREE.OctahedronGeometry(.08);
  const sm = [ac, ac2, 0xffffff];
  const sparks = new THREE.Group();
  for (let i = 0; i < (kids ? 9 : 6); i++) {
    const s = new THREE.Mesh(spark, new THREE.MeshStandardMaterial({ color: sm[i % 3], emissive: sm[i % 3], emissiveIntensity: .35, roughness: .3 }));
    const a = i / (kids ? 9 : 6) * Math.PI * 2; s.position.set(Math.cos(a) * 1.75, Math.sin(a * 2) * .45 + .2, Math.sin(a) * 1.75); sparks.add(s);
  }
  g.add(sparks); g.userData.orbit = sparks;
  g.position.y = .25; g.rotation.set(.18, -.4, -.08);
  const w = new THREE.Group(); w.add(g); w.userData.spin = g; w.scale.setScalar(.9); return w;
}

// ---------- Fisio: segmento de coluna (4 vértebras + discos) ----------
function spine(ac) {
  const g = new THREE.Group();
  const bone = new THREE.MeshPhysicalMaterial({ color: 0xeadfca, roughness: .5, clearcoat: .35, sheen: .3 });
  const disc = new THREE.MeshPhysicalMaterial({ color: ac, roughness: .25, clearcoat: 1, transmission: .25, thickness: .4 });
  const body = lathe([[0,-.18],[.48,-.18],[.54,-.15],[.52,0],[.54,.15],[.48,.18],[0,.18]], 56);
  const arch = new THREE.TorusGeometry(.26, .075, 12, 36, Math.PI);
  const proc = new THREE.ConeGeometry(.1, .55, 20);
  const trans = new THREE.CylinderGeometry(.07, .05, .42, 14);
  for (let i = 0; i < 4; i++) {
    const v = new THREE.Group(); v.position.y = 1.05 - i * .62; v.position.z = Math.sin(i * .9) * .12;
    v.add(new THREE.Mesh(body, bone));
    const a = new THREE.Mesh(arch, bone); a.rotation.x = Math.PI / 2; a.rotation.z = Math.PI; a.position.z = -.62; v.add(a);
    const lam = new THREE.Mesh(new THREE.BoxGeometry(.3, .24, .42), bone); lam.position.set(0, -.02, -.78); v.add(lam);
    const sp = new THREE.Mesh(proc, bone); sp.scale.set(1.6, 1, .8); sp.rotation.x = -Math.PI / 2 - .55; sp.position.set(0, -.2, -1.14); v.add(sp);
    for (const sx of [-1, 1]) { const t = new THREE.Mesh(trans, bone); t.rotation.z = sx * (Math.PI / 2 - .25); t.position.set(sx * .5, .02, -.55); v.add(t); }
    g.add(v);
    if (i < 3) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.47, .47, .16, 48), disc); d.position.set(0, 1.05 - i * .62 - .31, (Math.sin(i * .9) + Math.sin((i + 1) * .9)) * .06); g.add(d); }
  }
  g.rotation.set(.1, Math.PI / 2 + .45, 0);
  const w = new THREE.Group(); w.add(g); w.userData.spin = g; w.scale.setScalar(.95); return w;
}

// ---------- Estética: frasco conta-gotas de sérum ----------
function serum(ac, ac2) {
  const g = new THREE.Group();
  const glass = new THREE.MeshPhysicalMaterial({ color: ac.clone().lerp(new THREE.Color(0xffffff), .55), roughness: .06, metalness: 0, clearcoat: 1, transparent: true, opacity: .32, side: THREE.DoubleSide, depthWrite: false });
  g.add(new THREE.Mesh(lathe([[0,-1.2],[.5,-1.2],[.6,-1.14],[.64,-1.02],[.64,.55],[.6,.75],[.45,.92],[.28,1.02],[.25,1.1],[.25,1.28],[0,1.28]]), glass));
  const liquid = new THREE.Mesh(lathe([[0,-1.1],[.5,-1.1],[.57,-1.02],[.58,.25],[0,.25]]), new THREE.MeshPhysicalMaterial({ color: ac, roughness: .2, clearcoat: 1, transparent: true, opacity: .92 }));
  liquid.renderOrder = -1; g.add(liquid);
  const label = new THREE.Mesh(new THREE.CylinderGeometry(.655, .655, .7, 64, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xf6efe6, roughness: .6, sheen: .5, side: THREE.DoubleSide }));
  label.position.y = -.3; g.add(label);
  const line = new THREE.Mesh(new THREE.TorusGeometry(.657, .01, 8, 64), new THREE.MeshPhysicalMaterial({ color: 0xd8b07a, metalness: 1, roughness: .25 }));
  line.rotation.x = Math.PI / 2; line.position.y = -.02; g.add(line); const l2 = line.clone(); l2.position.y = -.58; g.add(l2);
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xd8b07a, metalness: 1, roughness: .22, clearcoat: .8 });
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(.31, .31, .32, 48), gold); collar.position.y = 1.4; g.add(collar);
  for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.315, .012, 8, 48), gold); r.rotation.x = Math.PI / 2; r.position.y = 1.29 + i * .11; g.add(r); }
  const bulb = new THREE.Mesh(lathe([[0,1.55],[.24,1.56],[.25,1.7],[.23,1.95],[.17,2.12],[.08,2.2],[0,2.22]], 64), new THREE.MeshPhysicalMaterial({ color: 0x2b211c, roughness: .45, clearcoat: .4 }));
  g.add(bulb);
  const pip = new THREE.Mesh(new THREE.CylinderGeometry(.05, .035, 2.2, 24), glass); pip.position.y = .2; g.add(pip);
  const drop = new THREE.Mesh(lathe([[0,-.18],[.08,-.14],[.11,-.05],[.09,.04],[.05,.12],[0,.2]], 32), new THREE.MeshPhysicalMaterial({ color: ac, roughness: .08, clearcoat: 1, transparent: true, opacity: .9 }));
  const dp = new THREE.Group(); drop.position.set(1.05, .2, .3); dp.add(drop); g.add(dp); g.userData.orbit = dp;
  g.position.y = -.35; g.rotation.set(.05, .5, -.12);
  const w = new THREE.Group(); w.add(g); w.userData.spin = g; w.scale.setScalar(.95); return w;
}

export function mount(canvas, opts = {}) {
  const kind = canvas.dataset.model || 'oficina';
  const ac = new THREE.Color(css('--ac')), ac2 = new THREE.Color(css('--ac2'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { canvas.closest('.stage')?.classList.add('no3d'); return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 50); cam.position.set(0, 0, 7.2);
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(ac, 3); rim.position.set(-4, 1.5, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight(ac2, 1); fill.position.set(-3, -2, 4); scene.add(fill);
  const model = kind === 'oficina' ? wheel(ac) : kind === 'fisio' ? spine(ac) : kind === 'estetica' ? serum(ac, ac2) : tooth(ac, ac2, kind === 'odontoped');
  const rig = new THREE.Group(); rig.add(model); scene.add(rig);
  const sc = document.createElement('canvas'); sc.width = sc.height = 128; const cx = sc.getContext('2d');
  const gr = cx.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, opacity: kind === 'oficina' ? .9 : .45 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = kind === 'estetica' ? -1.75 : kind === 'fisio' ? -1.55 : -1.62; scene.add(shadow);

  const base = { x: 0, y: 0 };
  const size = () => { const r = canvas.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.position.z = cam.aspect < .9 ? 8.8 : 7.8; base.x = cam.aspect < .9 ? 0 : .35; base.y = cam.aspect < .9 ? 0 : .2; cam.updateProjectionMatrix(); };
  size(); new ResizeObserver(size).observe(canvas);

  // estado controlado pelo GSAP (ponteiro + rolagem)
  const st = { rx: 0, ry: 0, scroll: 0, intro: reduce ? 1 : 0 };
  let visible = true, t0 = performance.now();
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }, { rootMargin: '80px' }).observe(canvas);
  const spin = model.userData.spin, orbit = spin.userData?.orbit || model.userData.orbit;
  function frame(now) {
    const t = (now - t0) / 1000;
    if (visible) {
      rig.rotation.x = st.rx * .35 + st.scroll * .25;
      rig.rotation.y = st.ry * .55 + st.scroll * 1.2 + (reduce ? 0 : Math.sin(t * .45) * .35);
      rig.position.x = base.x; rig.position.y = base.y + (reduce ? 0 : Math.sin(t * 1.1) * .08); shadow.position.x = base.x; shadow.scale.setScalar(1 - (rig.position.y - base.y) * .8);
      rig.scale.setScalar(.82 + .18 * st.intro);
      if (!reduce) {
        if (kind === 'oficina') spin.rotation.y = t * .55 + st.scroll * 3;
        if (orbit) orbit.rotation.y = t * .6;
      }
      renderer.render(scene, cam);
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if (reduce) setTimeout(() => renderer.render(scene, cam), 60);
  canvas.closest('.stage')?.classList.add('ready');
  return st;
}
