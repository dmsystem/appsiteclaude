/* Retentor radial em Three.js, construído em código (método img2threejs):
   spec -> blockout -> estrutura -> forma -> material -> luz -> interação.
   Aproximação estilizada de um retentor com armação metálica, lábio de elastômero e mola. */
(function(){
  const THREE = window.THREE;
  const host = document.getElementById('seal3d');
  if(!THREE || !host) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true, powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 1.6, 5.2);
  camera.lookAt(0, 0.15, 0);

  /* ambiente para reflexos do metal: gradiente pintado num canvas */
  {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128;
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 128);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(.42, '#9cc9ee'); gr.addColorStop(.55, '#0b2a55'); gr.addColorStop(1, '#020a18');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(40, 20, 60, 14); g.fillRect(170, 26, 40, 10);
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping; tex.colorSpace = THREE.SRGBColorSpace;
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromEquirectangular(tex).texture;
    tex.dispose(); pm.dispose();
  }
  scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x061a36, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 5, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0x3cc3ff, 2.4); rim.position.set(-4, 1, -3); scene.add(rim);

  const YS = .62; /* altura axial proporcional a um retentor real */
  /* corte de 300 graus para mostrar a seção do retentor */
  const START = Math.PI * 0.18, LEN = Math.PI * 2 - Math.PI * 0.36;

  function solid(profile, mat){
    const pts = profile.map(p => new THREE.Vector2(p[0], p[1] * YS));
    const lathe = new THREE.LatheGeometry(pts.concat([pts[0]]), 160, START, LEN);
    const shape = new THREE.Shape(pts);
    const cap = new THREE.ShapeGeometry(shape);
    cap.rotateY(-Math.PI / 2); cap.rotateY(START);
    const cap2 = cap.clone(); cap2.rotateY(LEN);
    const grp = new THREE.Group();
    grp.add(new THREE.Mesh(lathe, mat), new THREE.Mesh(cap, mat), new THREE.Mesh(cap2, mat));
    return grp;
  }

  const metal = new THREE.MeshStandardMaterial({color:0xc9d2de, metalness:1, roughness:.28, side:THREE.DoubleSide});
  const rubber = new THREE.MeshPhysicalMaterial({color:0x2bb3c0, metalness:0, roughness:.55, clearcoat:.25, clearcoatRoughness:.6, side:THREE.DoubleSide});
  const springM = new THREE.MeshStandardMaterial({color:0xe9eef5, metalness:1, roughness:.22});

  /* forma: armação em L, corpo de borracha com lábio principal e lábio de pó */
  const caseProfile = [[1.00,-.32],[1.05,-.32],[1.05,.30],[0.74,.30],[0.74,.25],[1.00,.25]];
  const rubberProfile = [[1.05,-.36],[1.10,-.36],[1.10,.34],[0.70,.34],[0.70,.24],
    [0.73,.10],[0.66,-.02],[0.57,-.15],[0.55,-.19],[0.60,-.21],[0.70,-.12],[0.80,.02],[0.92,.12],[0.99,.20],[1.00,-.32],[1.05,-.32]];
  /* lábio de pó superior */
  const dustProfile = [[0.70,.34],[0.62,.46],[0.60,.49],[0.64,.49],[0.74,.36]];

  const caseG = solid(caseProfile, metal);
  const rubberG = new THREE.Group();
  rubberG.add(solid(rubberProfile, rubber), solid(dustProfile, rubber));

  /* mola helicoidal enrolada no lábio */
  const R = 0.775, a = 0.036, turns = 110;
  class Helix extends THREE.Curve{
    getPoint(t, out = new THREE.Vector3()){
      const th = START + t * LEN, ph = t * turns * Math.PI * 2;
      const rr = R + a * Math.cos(ph);
      return out.set(rr * Math.sin(th), -0.07 * YS + a * Math.sin(ph), rr * Math.cos(th));
    }
  }
  const springG = new THREE.Mesh(new THREE.TubeGeometry(new Helix(), 2600, 0.011, 6, false), springM);

  const seal = new THREE.Group();
  seal.add(caseG, rubberG, springG);
  seal.rotation.x = 0.5;
  scene.add(seal);

  /* sombra de contato */
  const sh = document.createElement('canvas'); sh.width = sh.height = 128;
  const sg = sh.getContext('2d'); const rg = sg.createRadialGradient(64,64,0,64,64,64);
  rg.addColorStop(0,'rgba(0,0,0,.55)'); rg.addColorStop(1,'rgba(0,0,0,0)'); sg.fillStyle = rg; sg.fillRect(0,0,128,128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 2.9), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sh), transparent:true, depthWrite:false}));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.9; scene.add(shadow);

  /* estado controlado pelo GSAP (window.SEAL) */
  const S = window.SEAL = window.SEAL || {spin:0, explode:0, tilt:0.5, color:0};
  S.colors = S.colors || [0x2bb3c0,0xb7bec8,0xb0704a,0x1f5fb8,0xf0c2a8,0xe7b49a];
  const tmpA = new THREE.Color(), tmpB = new THREE.Color();
  const anchors = {
    case: new THREE.Vector3(), rubber: new THREE.Vector3(), spring: new THREE.Vector3()
  };
  const labels = {case:document.getElementById('lb-case'), rubber:document.getElementById('lb-rubber'), spring:document.getElementById('lb-spring')};

  let w = 0, h = 0, mx = 0, my = 0, cmx = 0, cmy = 0;
  function size(){
    w = host.clientWidth; h = host.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.z = w < 600 ? 7.4 : 6.4;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(size).observe(host); size();
  if(matchMedia('(pointer:fine)').matches) host.addEventListener('pointermove', e => {
    const r = host.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5;
  });
  host.addEventListener('pointerleave', () => { mx = my = 0; });

  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(host);

  const v = new THREE.Vector3();
  function place(el, vec){
    if(!el) return;
    v.copy(vec).project(camera);
    el.style.transform = `translate(${(v.x * .5 + .5) * w}px, ${(-v.y * .5 + .5) * h}px)`;
  }
  let t0 = performance.now();
  function frame(now){
    requestAnimationFrame(frame);
    if(!visible) return;
    const dt = Math.min(.05, (now - t0) / 1000); t0 = now;
    cmx += (mx - cmx) * .06; cmy += (my - cmy) * .06;
    if(!reduce) S.spin += dt * .25;
    seal.rotation.y = S.spin + cmx * .8;
    seal.rotation.x = S.tilt + cmy * .4;
    const e = S.explode;
    caseG.position.y = e * .55; springG.position.y = -e * .55;
    springG.scale.setScalar(1 + e * .12);
    rubberG.position.y = 0;
    /* cor do elastômero por linha */
    const i = Math.floor(S.color) % 6, f = S.color - Math.floor(S.color);
    rubber.color.copy(tmpA.setHex(S.colors[i]).lerp(tmpB.setHex(S.colors[(i + 1) % 6]), f));
    seal.updateMatrixWorld();
    anchors.case.set(-0.9, .30 * YS, 0).applyMatrix4(caseG.matrixWorld);
    anchors.rubber.set(-1.10, -.1 * YS, 0).applyMatrix4(rubberG.matrixWorld);
    anchors.spring.set(-.775, -.07 * YS, 0).applyMatrix4(springG.matrixWorld);
    place(labels.case, anchors.case); place(labels.rubber, anchors.rubber); place(labels.spring, anchors.spring);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  host.classList.add('live');
  document.dispatchEvent(new Event('seal3d:ready'));
})();
