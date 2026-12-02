/* Dente molar em Three.js, construído só em código (método img2threejs):
   spec -> blockout (perfil em torno) -> estrutura (coroa + 2 raízes) -> forma (cúspides, fossa)
   -> material (esmalte perolado) -> luz -> interação (rolagem + arrastar).
   O estado vem de window.TOOTH, que o GSAP anima com a rolagem:
   scan 0..1 (escaneamento), white 0..1 (clareamento), implant 0..1 (implante). */
(function(){
  const THREE = window.THREE;
  const host = document.getElementById('tooth3d');
  if(!THREE || !host) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try{
    renderer = new THREE.WebGLRenderer({antialias:(devicePixelRatio || 1) < 1.5, alpha:true, powerPreference:'high-performance'});
  }catch(e){ return; }
  const maxDpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 1.75);
  let dpr = maxDpr;
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  const target = new THREE.Vector3(0, -0.22, 0);

  /* ambiente quente para o brilho do esmalte */
  {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128;
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 128);
    gr.addColorStop(0, '#fff6ee'); gr.addColorStop(.45, '#f2c4ad'); gr.addColorStop(.58, '#3b4840'); gr.addColorStop(1, '#141a17');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
    g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(36, 18, 70, 16); g.fillRect(168, 24, 44, 10);
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping; tex.colorSpace = THREE.SRGBColorSpace;
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromEquirectangular(tex).texture;
    tex.dispose(); pm.dispose();
  }
  scene.add(new THREE.HemisphereLight(0xfff1e6, 0x1d2620, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 2.0); key.position.set(3, 5, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xf2a184, 2.6); rim.position.set(-4, 1.5, -3); scene.add(rim);

  /* ---------- coroa: perfil girado + deformação para cúspides ---------- */
  const crownProfile = [[0.001,-0.30],[0.30,-0.28],[0.40,-0.18],[0.45,-0.04],[0.53,0.12],[0.60,0.32],[0.62,0.50],
    [0.60,0.65],[0.53,0.77],[0.42,0.83],[0.28,0.80],[0.14,0.74],[0.001,0.72]].map(p => new THREE.Vector2(p[0], p[1]));
  const crownG = new THREE.LatheGeometry(crownProfile, 112);
  {
    const pos = crownG.attributes.position, v = new THREE.Vector3();
    const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    for(let i = 0; i < pos.count; i++){
      v.fromBufferAttribute(pos, i);
      const th = Math.atan2(v.z, v.x), r = Math.hypot(v.x, v.z);
      const sq = 1 + 0.07 * Math.cos(4 * th);              /* contorno mais quadrado, como um molar */
      let y = v.y;
      const top = sm(0.5, 0.84, y);
      const cusp = Math.pow(Math.max(0, Math.cos(4 * th)), 1.6);
      y += 0.13 * top * cusp * Math.min(1, r / 0.45);       /* quatro cúspides */
      if(y > 0.6 && r < 0.36) y -= 0.07 * (1 - r / 0.36);   /* fossa central */
      y += 0.02 * top * Math.sin(9 * th) * (r / 0.6);       /* sulcos sutis */
      v.x = Math.cos(th) * r * sq; v.z = Math.sin(th) * r * sq * 0.9;
      v.y = y;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    crownG.computeVertexNormals();
  }
  const enamel = new THREE.MeshPhysicalMaterial({color:0xe7d4a6, roughness:.22, metalness:0, clearcoat:1, clearcoatRoughness:.12});
  const crown = new THREE.Mesh(crownG, enamel);

  /* grade de escaneamento sobre a coroa */
  const wire = new THREE.Mesh(crownG, new THREE.MeshBasicMaterial({color:0xf2c4ad, wireframe:true, transparent:true, opacity:0, depthWrite:false}));
  wire.scale.setScalar(1.012);

  /* ---------- raízes ---------- */
  const rootProfile = [[0.001,-1.38],[0.07,-1.34],[0.14,-1.12],[0.20,-0.78],[0.24,-0.45],[0.25,-0.22],[0.20,-0.08],[0.001,-0.04]]
    .map(p => new THREE.Vector2(p[0], p[1]));
  const rootGeo = new THREE.LatheGeometry(rootProfile, 64);
  const rootMat = new THREE.MeshPhysicalMaterial({color:0xe2c99a, roughness:.45, clearcoat:.4, transparent:true, opacity:1});
  const roots = new THREE.Group();
  [-1, 1].forEach(s => {
    const m = new THREE.Mesh(rootGeo, rootMat);
    m.position.set(s * 0.2, 0, 0); m.rotation.z = s * 0.1; m.scale.set(1, 1, 0.85);
    roots.add(m);
  });

  /* ---------- implante: parafuso de titânio + pilar ---------- */
  const ti = new THREE.MeshStandardMaterial({color:0xc3c8cf, metalness:1, roughness:.28, transparent:true, opacity:0});
  const implant = new THREE.Group();
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.11, 1.1, 48), ti); core.position.y = -0.75;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.14, 48), ti); tip.rotation.x = Math.PI; tip.position.y = -1.37;
  class Helix extends THREE.Curve{
    getPoint(t, out = new THREE.Vector3()){
      const th = t * Math.PI * 2 * 11, y = -0.24 - t * 1.02, r = 0.165 - t * 0.05;
      return out.set(Math.cos(th) * r, y, Math.sin(th) * r);
    }
  }
  const thread = new THREE.Mesh(new THREE.TubeGeometry(new Helix(), 520, 0.026, 6, false), ti);
  const abut = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, 0.24, 48), ti); abut.position.y = -0.1;
  implant.add(core, tip, thread, abut);

  /* ---------- anel de escaneamento ---------- */
  const ringMat = new THREE.MeshBasicMaterial({color:0xffd9c6, transparent:true, opacity:0, depthWrite:false});
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.008, 6, 120), ringMat); ring.rotation.x = Math.PI / 2;
  const glowC = document.createElement('canvas'); glowC.width = glowC.height = 128;
  { const g = glowC.getContext('2d'), rg = g.createRadialGradient(64,64,10,64,64,64);
    rg.addColorStop(0,'rgba(242,196,173,0)'); rg.addColorStop(.72,'rgba(242,196,173,.35)'); rg.addColorStop(1,'rgba(242,196,173,0)');
    g.fillStyle = rg; g.fillRect(0,0,128,128); }
  const discMat = new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(glowC), transparent:true, opacity:0, depthWrite:false, side:THREE.DoubleSide});
  const disc = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), discMat); disc.rotation.x = -Math.PI / 2;
  const scanner = new THREE.Group(); scanner.add(ring, disc);

  /* ---------- brilhos do clareamento ---------- */
  const starC = document.createElement('canvas'); starC.width = starC.height = 64;
  { const g = starC.getContext('2d'); g.translate(32,32);
    const rg = g.createRadialGradient(0,0,0,0,0,30); rg.addColorStop(0,'rgba(255,255,255,1)'); rg.addColorStop(.25,'rgba(255,244,236,.6)'); rg.addColorStop(1,'rgba(255,255,255,0)');
    g.fillStyle = rg; g.beginPath();
    for(let i = 0; i < 8; i++){ const a = i * Math.PI / 4, rr = i % 2 ? 7 : 30; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    g.closePath(); g.fill(); }
  const N = 36, sp = new Float32Array(N * 3), seeds = [];
  for(let i = 0; i < N; i++){
    const a = Math.random() * Math.PI * 2, r = 0.7 + Math.random() * 0.55, y = -0.1 + Math.random() * 1.15;
    sp.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3); seeds.push(Math.random() * 6.28);
  }
  const sparkGeo = new THREE.BufferGeometry(); sparkGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const sparkMat = new THREE.PointsMaterial({size:.16, map:new THREE.CanvasTexture(starC), transparent:true, opacity:0, depthWrite:false, blending:THREE.AdditiveBlending});
  const sparks = new THREE.Points(sparkGeo, sparkMat);

  /* ---------- montagem ---------- */
  const crownGrp = new THREE.Group(); crownGrp.add(crown, wire);
  const tooth = new THREE.Group(); tooth.add(crownGrp, roots, implant, sparks);
  const world = new THREE.Group(); world.add(tooth, scanner);
  scene.add(world);

  /* sombra de contato */
  const sh = document.createElement('canvas'); sh.width = sh.height = 128;
  { const g = sh.getContext('2d'), rg = g.createRadialGradient(64,64,0,64,64,64);
    rg.addColorStop(0,'rgba(0,0,0,.5)'); rg.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0,0,128,128); }
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sh), transparent:true, depthWrite:false}));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.62; scene.add(shadow);

  /* ---------- estado e interação ---------- */
  const S = window.TOOTH = window.TOOTH || {scan:0, white:0, implant:0, spin:0};
  const yellow = new THREE.Color(0xe7d4a6), white = new THREE.Color(0xfbfaf5), rootY = new THREE.Color(0xe2c99a);

  let w = 0, h = 0;
  function size(){
    w = host.clientWidth; h = host.clientHeight; if(!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const d = camera.aspect < .8 ? 7.6 : 6.4;
    camera.position.set(0, 0.55, d); camera.lookAt(target);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(size).observe(host); size();

  /* arrastar para girar, com inércia (o gesto continua com a velocidade do dedo/mouse) */
  let drag = false, lx = 0, vel = 0, extra = 0, mx = 0, my = 0, cmx = 0, cmy = 0;
  host.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; vel = 0; host.setPointerCapture(e.pointerId); host.classList.add('drag'); });
  host.addEventListener('pointermove', e => {
    const r = host.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5;
    if(!drag) return;
    const dx = e.clientX - lx; lx = e.clientX;
    vel = dx * 0.012; extra += vel;
  });
  const up = () => { drag = false; host.classList.remove('drag'); };
  host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
  host.addEventListener('pointerleave', () => { mx = my = 0; });

  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(host);

  let t0 = performance.now(), time = 0;
  function frame(now){
    requestAnimationFrame(frame);
    if(!visible || !w) return;
    const dt = Math.min(.05, (now - t0) / 1000); t0 = now; time += dt;
    if(!drag){ extra += vel; vel *= 0.94; }
    cmx += (mx - cmx) * .06; cmy += (my - cmy) * .06;
    const idle = reduce ? 0 : time * .22;

    world.rotation.y = idle + S.spin + extra + cmx * .5;
    world.rotation.x = .12 + cmy * .25;
    tooth.position.y = reduce ? 0 : Math.sin(time * 1.1) * .035;

    /* escaneamento: anel desce pela coroa, grade aparece */
    const sOn = Math.sin(Math.min(1, S.scan) * Math.PI);
    scanner.position.y = 0.98 - S.scan * 2.4;
    ringMat.opacity = sOn; discMat.opacity = sOn * .9;
    wire.material.opacity = sOn * .28;
    wire.visible = scanner.visible = sOn > .002;

    /* clareamento: amarelado -> branco, brilhos piscando */
    enamel.color.copy(yellow).lerp(white, S.white);
    rootMat.color.copy(rootY).lerp(white, S.white * .35);
    const wOn = Math.sin(Math.min(1, S.white) * Math.PI) * .9 + (S.white > .99 ? .25 : 0);
    sparkMat.opacity = wOn * (1 - S.implant);
    sparks.visible = sparkMat.opacity > .002;
    const arr = sparkGeo.attributes.position.array;
    for(let i = 0; i < N; i++) arr[i * 3 + 1] += Math.sin(time * 2 + seeds[i]) * .0009;
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.size = .12 + Math.sin(time * 3) * .03;

    /* implante: raízes saem, parafuso sobe, coroa encaixa por cima */
    const im = S.implant;
    rootMat.opacity = 1 - Math.min(1, im * 1.6);
    roots.visible = rootMat.opacity > .01;
    roots.position.y = -im * .5;
    ti.opacity = Math.min(1, im * 1.8);
    implant.visible = ti.opacity > .01;
    implant.position.y = -1.1 * (1 - im);
    implant.rotation.y = (1 - im) * 6;
    crownGrp.position.y = Math.sin(im * Math.PI) * .36 + im * .06;

    renderer.render(scene, camera);
    /* resolução adaptativa: se os quadros passarem de ~24 ms, reduz a densidade de pixels (e volta a subir se sobrar folga) */
    acc += dt; n++;
    if(n >= 40){
      const avg = acc / n; acc = 0; n = 0;
      const next = avg > .024 ? Math.max(.75, dpr - .25) : (avg < .0135 ? Math.min(maxDpr, dpr + .25) : dpr);
      if(next !== dpr){ dpr = next; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); }
    }
  }
  let acc = 0, n = 0;
  requestAnimationFrame(frame);
  host.classList.add('live');
})();
