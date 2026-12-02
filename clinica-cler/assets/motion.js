/* Movimento da prévia Cler com GSAP + ScrollTrigger + SplitText (diretrizes greensock/gsap-skills):
   só transform/opacity/clip-path, autoAlpha, gsap.matchMedia para tela e prefers-reduced-motion,
   ScrollTriggers criados de cima para baixo, scrub suave. Microinterações no espírito de Emil Kowalski:
   ease-out forte, nada surge de scale(0), hover só com mouse, feedback curto ao tocar. */
(function(){
  const g = window.gsap, ST = window.ScrollTrigger, Split = window.SplitText;
  if(!g || !ST) return;
  g.registerPlugin(ST); if(Split) g.registerPlugin(Split);
  ST.config({ignoreMobileResize:true});
  const root = document.documentElement;
  root.classList.add('gs');
  window.__gsPar = true; /* daqui em diante o parallax das fotos fica com o GSAP, sem ler layout a cada rolagem */

  const T = window.TOOTH = window.TOOTH || {scan:0, white:0, implant:0, spin:0};
  const $$ = s => g.utils.toArray(s);
  const fine = matchMedia('(pointer:fine)').matches;

  /* Three.js só carrega quando a pessoa começa a rolar e a seção 3D se aproxima */
  const stage = document.getElementById('tooth3d');
  if(stage){
    let loading = false;
    const load3d = () => {
      if(loading) return; loading = true;
      const s1 = document.createElement('script'); s1.src = 'assets/three.min.js';
      s1.onload = () => { const s2 = document.createElement('script'); s2.src = 'assets/tooth3d.js'; document.body.appendChild(s2); };
      document.body.appendChild(s1);
    };
    const io = new IntersectionObserver(es => { if(es[0].isIntersecting){ load3d(); io.disconnect(); } }, {rootMargin:'120% 0px'});
    const arm = () => io.observe(stage);
    let armed = false;
    ['scroll','pointerdown','touchstart','keydown','pointermove'].forEach(e => addEventListener(e, () => { if(!armed){ armed = true; arm(); } }, {passive:true, once:true}));
  }

  /* barra de progresso da leitura */
  g.to('.prog', {scaleX:1, ease:'none', scrollTrigger:{start:0, end:'max', scrub:.3}});

  /* espera as fontes para o SplitText medir as linhas certas */
  const fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1500))]);
  fontsReady.then(() => {
  const mm = g.matchMedia();
  mm.add({desk:'(min-width: 981px)', motion:'(prefers-reduced-motion: no-preference)'}, ctx => {
    const {desk, motion} = ctx.conditions;
    if(!motion){
      root.classList.add('gs-static');
      g.set(T, {scan:0, white:1, implant:0});
      return () => root.classList.remove('gs-static');
    }

    /* HERO: a colagem se afasta ao rolar (sem inclinação: tasteskill pede hover calmo) */
    const col = document.querySelector('.hero .col');
    if(col){
      g.to(col, {yPercent:-8, scale:.94, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
      g.to('.seal', {rotation:200, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:.6}});
    }

    /* FAIXA: loop infinito que acelera e inverte com a velocidade da rolagem */
    const track = document.querySelector('.mq .t');
    if(track){
      const skew = g.quickTo('.mq', 'skewX', {duration:.5, ease:'power3.out'});
      const loop = g.to(track, {xPercent:-50, duration:38, ease:'none', repeat:-1});
      ST.create({trigger:'.mq', start:'top bottom', end:'bottom top', onUpdate: self => {
        const v = self.getVelocity(), dir = self.direction;
        g.to(loop, {timeScale: dir * Math.min(6, 1 + Math.abs(v) / 260), duration:.25, overwrite:true,
          onComplete: () => g.to(loop, {timeScale: dir, duration:1.2, ease:'power2.out'})});
        skew(g.utils.clamp(-6, 6, v / -300));
      }, onLeave: () => skew(0), onLeaveBack: () => skew(0)});
      ST.addEventListener('scrollEnd', () => skew(0));
    }

    /* TÍTULOS: palavras sobem de dentro de uma máscara */
    const splits = [];
    /* pontuação logo depois de um <em> entra nele, para a vírgula não cair sozinha na linha de baixo */
    $$('.h2 em, .quote em').forEach(em => {
      const n = em.nextSibling;
      if(n && n.nodeType === 3){ const m = n.textContent.match(/^[.,;:!?]+/); if(m){ em.append(m[0]); em.normalize(); n.textContent = n.textContent.slice(m[0].length); } }
    });
    if(Split){
      $$('.h2').forEach(h => {
        const sp = new Split(h, {type:'lines,words', mask:'lines', smartWrap:true});
        splits.push(sp);
        g.from(sp.words, {yPercent:115, rotation:4, duration:1, ease:'power4.out', stagger:.045, scrollTrigger:{trigger:h, start:'top 86%', once:true}});
      });
      /* MANIFESTO: a frase acende palavra por palavra conforme a leitura */
      const q = document.querySelector('.quote');
      if(q){
        const sq = new Split(q, {type:'words', smartWrap:true}); splits.push(sq);
        g.fromTo(sq.words, {opacity:.14}, {opacity:1, ease:'none', stagger:.1, scrollTrigger:{trigger:q, start:'top 80%', end:'bottom 45%', scrub:true}});
      }
    }

    /* PARALLAX das fotos: calculado uma vez pelo ScrollTrigger, só transform */
    $$('[data-par]').forEach(im => {
      const k = parseFloat(im.dataset.par) * 100;
      g.fromTo(im, {yPercent:-k, scale:1.12}, {yPercent:k, scale:1.12, ease:'none', scrollTrigger:{trigger:im.parentElement, start:'top bottom', end:'bottom top', scrub:true}});
    });

    /* MANIFESTO: foto abre de dentro de um arco (clip-path só no computador; no celular repinta demais) */
    if(desk) g.fromTo('.man .ph', {clipPath:'inset(18% 14% 0% 14% round 220px 220px 28px 28px)'}, {clipPath:'inset(0% 0% 0% 0% round 28px 28px 28px 28px)', ease:'none',
      scrollTrigger:{trigger:'.man .ph', start:'top 92%', end:'top 35%', scrub:.6}});

    /* 3D: seção fixada; a rolagem conduz escaneamento -> clareamento -> implante */
    const steps = $$('.x3d .stp');
    const bar = document.querySelector('.x3d .bar i');
    let cur = -1;
    /* status sobre o dente: o texto troca com blur (text swap), brilha enquanto trabalha e ganha um check no fim */
    const status = document.getElementById('tstatus'), stx = status && status.querySelector('.tx');
    const labels = ['Escaneando o dente', 'Clareando o esmalte', 'Implante encaixado'];
    let swapT;
    const swap = n => {
      if(!stx) return;
      clearTimeout(swapT);
      stx.classList.add('out');
      swapT = setTimeout(() => {
        stx.textContent = labels[n]; status.classList.toggle('done', n === 2);
        stx.classList.remove('out'); stx.classList.add('in'); void stx.offsetWidth; stx.classList.remove('in');
      }, 150);
    };
    const setStep = n => { if(n === cur) return; const first = cur < 0; cur = n; steps.forEach((li, i) => li.classList.toggle('on', i === n)); if(n >= 0 && !first) swap(n); };
    setStep(0);
    if(document.getElementById('sorriso')){
      const tl = g.timeline({defaults:{ease:'power2.inOut'}, scrollTrigger:{
        trigger:'#sorriso', start:'top top', end: desk ? '+=280%' : '+=220%', pin:'.x3d-pin', scrub:1, anticipatePin:1,
        onUpdate: self => { const p = self.progress; setStep(p < .36 ? 0 : p < .68 ? 1 : 2); if(bar) bar.style.transform = 'scaleY(' + p.toFixed(3) + ')'; }
      }});
      tl.fromTo(T, {scan:0}, {scan:1, duration:3, ease:'none'})
        .to(T, {spin:'+=1.2', duration:3}, 0)
        .fromTo(T, {white:0}, {white:1, duration:3}, 3.2)
        .to(T, {spin:'+=1.6', duration:3}, 3.2)
        .fromTo(T, {implant:0}, {implant:1, duration:3}, 6.4)
        .to(T, {spin:'+=1', duration:3}, 6.4)
        .to({}, {duration:.6});
    }

    /* TRATAMENTOS: cartões entram em lote girando em 3D */
    const cards = $$('.bento .cd');
    cards.forEach(c => c.classList.remove('rv'));
    g.set(cards, {transformPerspective:1000, autoAlpha:0});
    ST.batch(cards, {start:'top 92%', once:true, onEnter: b => g.fromTo(b,
      {y:80, rotationX:-22, autoAlpha:0}, {y:0, rotationX:0, autoAlpha:1, duration:1.1, ease:'power3.out', stagger:.1})});
    /* hover do cartão (tasteskill): sobe 3px; o brilho que atravessa fica no CSS */
    if(desk && fine){
      cards.forEach(c => {
        const ty = g.quickTo(c, 'y', {duration:.35, ease:'power3.out'});
        c.addEventListener('pointerenter', () => ty(-3));
        c.addEventListener('pointerleave', () => ty(0));
      });
    }

    /* INFANTIL: fotos flutuam em velocidades diferentes, o brilho atravessa o bloco */
    g.fromTo('.kid .duo div:nth-child(1)', {y:40}, {y:-40, ease:'none', scrollTrigger:{trigger:'.kid .box', start:'top bottom', end:'bottom top', scrub:true}});
    g.fromTo('.kid .duo div:nth-child(2)', {y:110}, {y:-10, ease:'none', scrollTrigger:{trigger:'.kid .box', start:'top bottom', end:'bottom top', scrub:true}});
    g.fromTo('.kid .glow', {xPercent:30, yPercent:-20}, {xPercent:-160, yPercent:60, ease:'none', scrollTrigger:{trigger:'.kid .box', start:'top bottom', end:'bottom top', scrub:true}});
    ST.batch('.ticks li', {start:'top 92%', once:true, onEnter: b => g.fromTo(b, {x:-24, autoAlpha:0}, {x:0, autoAlpha:1, duration:.7, ease:'power3.out', stagger:.08})});

    /* JORNADA: a linha do tempo se desenha e cada etapa acende quando passa pelo centro */
    g.fromTo('.steps .line i', {scaleY:0}, {scaleY:1, ease:'none', scrollTrigger:{trigger:'.steps', start:'top 62%', end:'bottom 62%', scrub:.4}});
    $$('.steps .st').forEach(s => ST.create({trigger:s, start:'top 62%', end:'bottom 62%', toggleClass:{targets:s, className:'act'}}));

    /* EQUIPE: retratos abrem de baixo para cima */
    const pfs = $$('.team .pf');
    pfs.forEach(p => p.classList.remove('rv'));
    ST.batch(pfs, {start:'top 90%', once:true, onEnter: b => {
      g.fromTo(b, {clipPath:'inset(100% 0% 0% 0% round 28px)'}, {clipPath:'inset(0% 0% 0% 0% round 28px)', duration:1.2, ease:'power4.out', stagger:.12});
      g.fromTo(b.map(p => p.querySelector('img')).filter(Boolean), {scale:1.3}, {scale:1, duration:1.6, ease:'power3.out', stagger:.12});
    }});

    /* GALERIA: no computador, a rolagem vertical vira um passeio horizontal */
    const rail = document.getElementById('rail');
    if(desk && rail){
      root.classList.add('gs-h');
      const dist = () => rail.scrollWidth - innerWidth + innerWidth * .04;
      const ht = g.to(rail, {x: () => -dist(), ease:'none', scrollTrigger:{trigger:'.gal', start:'top top', end: () => '+=' + dist(), pin:true, scrub:1, invalidateOnRefresh:true, anticipatePin:1}});
      $$('#rail figure').forEach((f, i) => {
        g.fromTo(f.querySelector('img'), {xPercent:-8, scale:1.15}, {xPercent:8, scale:1.15, ease:'none', scrollTrigger:{trigger:f, containerAnimation:ht, start:'left right', end:'right left', scrub:true}});
        g.fromTo(f, {rotation: i % 2 ? 3 : -3}, {rotation: i % 2 ? -3 : 3, ease:'none', scrollTrigger:{trigger:f, containerAnimation:ht, start:'left right', end:'right left', scrub:true}});
      });
    }else{
      ST.batch('#rail figure', {start:'top 95%', once:true, onEnter: b => g.fromTo(b, {x:60, autoAlpha:0}, {x:0, autoAlpha:1, duration:.9, ease:'power3.out', stagger:.08})});
    }

    /* CTA FINAL: abre como uma cortina e a foto desacelera */
    if(desk) g.fromTo('.fin .box', {clipPath:'inset(14% 9% 14% 9% round 140px)'}, {clipPath:'inset(0% 0% 0% 0% round 48px)', ease:'none',
      scrollTrigger:{trigger:'.fin .box', start:'top 96%', end:'top 40%', scrub:.6}});

    /* SELO (CircularText do React Bits): gira sempre e acelera quando o mouse passa por cima */
    const ring = document.querySelector('.seal svg');
    if(ring){
      const spin = g.to(ring, {rotation:360, duration:22, ease:'none', repeat:-1, transformOrigin:'50% 50%'});
      const seal = document.querySelector('.seal');
      if(fine){
        seal.addEventListener('pointerenter', () => { g.to(spin, {timeScale:5, duration:.6, ease:'power2.out'}); g.to(seal, {scale:1.06, duration:.4, ease:'power3.out'}); });
        seal.addEventListener('pointerleave', () => { g.to(spin, {timeScale:1, duration:1.2, ease:'power2.out'}); g.to(seal, {scale:1, duration:.5, ease:'power3.out'}); });
      }
    }

    return () => { root.classList.remove('gs-h'); splits.forEach(s => s.revert()); cards.forEach(c => c.classList.add('rv', 'on')); setStep(-1); };
  });
  ST.refresh();
  });

  const red = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* FAÍSCAS ao tocar nos botões (ClickSpark do React Bits): um canvas só, desenha só enquanto há faíscas */
  if(!red){
    const cv = document.createElement('canvas'); cv.className = 'spark'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    const cx = cv.getContext('2d'); let sparks = [], running = false, dpr = 1;
    const fit = () => { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
    fit(); addEventListener('resize', fit);
    const draw = now => {
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, innerWidth, innerHeight);
      sparks = sparks.filter(sp => {
        const t = (now - sp.t0) / 420; if(t >= 1) return false;
        const e = 1 - Math.pow(1 - t, 3), d = 6 + e * 26, len = 10 * (1 - e);
        cx.strokeStyle = sp.c; cx.lineWidth = 2; cx.lineCap = 'round'; cx.globalAlpha = 1 - t;
        cx.beginPath(); cx.moveTo(sp.x + Math.cos(sp.a) * d, sp.y + Math.sin(sp.a) * d);
        cx.lineTo(sp.x + Math.cos(sp.a) * (d + len), sp.y + Math.sin(sp.a) * (d + len)); cx.stroke();
        return true;
      });
      cx.globalAlpha = 1;
      if(sparks.length) requestAnimationFrame(draw); else { running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
    };
    document.addEventListener('pointerdown', e => {
      const b = e.target.closest('.btn, .wa, .mbar a, .acc-h'); if(!b) return;
      const c = b.closest('.x3d, .tm, .fin, .mq') || b.classList.contains('b1') ? '#f2c4ad' : '#c97a5a';
      const t0 = performance.now();
      for(let i = 0; i < 8; i++) sparks.push({x:e.clientX, y:e.clientY, a:i / 8 * Math.PI * 2, t0, c});
      if(!running){ running = true; requestAnimationFrame(draw); }
    });
  }

  /* âncoras: rolagem suave feita em JS (o scroll-behavior do CSS atrapalha o ScrollTrigger) */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if(!a) return;
    const id = a.getAttribute('href'); if(id.length < 2) return;
    const el = document.querySelector(id); if(!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + scrollY - 70;
    scrollTo({top, behavior: red ? 'auto' : 'smooth'});
  });

  addEventListener('load', () => ST.refresh());
  document.fonts && document.fonts.ready.then(() => ST.refresh());
})();
