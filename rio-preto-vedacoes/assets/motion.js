/* Movimento com GSAP + ScrollTrigger + SplitText (diretrizes greensock/gsap-skills):
   transform/opacity, autoAlpha, matchMedia para responsivo e prefers-reduced-motion,
   ScrollTrigger criados de cima para baixo, scrub suave, sem pin desnecessário. */
(function(){
  const g = window.gsap, ST = window.ScrollTrigger, Split = window.SplitText;
  if(!g || !ST) return;
  g.registerPlugin(ST); if(Split) g.registerPlugin(Split);
  ST.config({ignoreMobileResize:true});
  const root = document.documentElement;
  root.classList.add('gs');
  window.__gsMeet = true;

  const SEAL = window.SEAL = window.SEAL || {spin:0, explode:0, tilt:.5, color:0};
  const names = ['Simmerring®','Simmerring® B2PT','Simmerring® BlueSeal','Simmerring® MSS3','Radiamatic® HTS II','Gerromatic'];

  /* carrega o Three.js só quando a seção 3D se aproxima (não pesa no carregamento inicial) */
  const stage = document.getElementById('seal3d');
  let loading = false;
  const load3d = () => {
    if(loading) return; loading = true;
    const s1 = document.createElement('script'); s1.src = 'assets/three.min.js';
    s1.onload = () => { const s2 = document.createElement('script'); s2.src = 'assets/seal3d.js'; document.body.appendChild(s2); };
    document.body.appendChild(s1);
  };
  /* só depois que a pessoa interage (rolar, tocar, mover o mouse): o 3D nunca disputa o carregamento inicial */
  if(stage){
    const arm = () => {
      ['scroll','pointerdown','touchstart','keydown','pointermove'].forEach(e => removeEventListener(e, arm));
      const io = new IntersectionObserver(es => { if(es[0].isIntersecting){ io.disconnect(); load3d(); } }, {rootMargin:'900px 0px'});
      io.observe(stage);
    };
    ['scroll','pointerdown','touchstart','keydown','pointermove'].forEach(e => addEventListener(e, arm, {passive:true, once:true}));
  }

  const mm = g.matchMedia();
  mm.add({desk:'(min-width: 941px)', motion:'(prefers-reduced-motion: no-preference)'}, ctx => {
    const {desk, motion} = ctx.conditions;
    if(!motion){
      root.classList.add('gs-static');
      g.set(SEAL, {explode:.6});
      return () => root.classList.remove('gs-static');
    }

    /* HERO: a foto e o texto reagem à rolagem (a entrada do título fica no CSS, para não atrasar a primeira tela) */
    if(desk){
      g.to('.hero .photo img', {yPercent:10, scale:1.06, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
      g.to('.hero .wrap > div:first-child', {yPercent:-10, autoAlpha:.35, ease:'none', scrollTrigger:{trigger:'.hero', start:'center center', end:'bottom top', scrub:true}});
    }

    /* FAIXA: loop infinito que acelera e inverte com a velocidade da rolagem */
    const track = document.getElementById('mq');
    let loop;
    if(track){
      loop = g.to(track, {xPercent:-50, duration:36, ease:'none', repeat:-1});
      let dir = 1;
      ST.create({trigger:'.marq', start:'top bottom', end:'bottom top', onUpdate: self => {
        const v = self.getVelocity(); dir = self.direction;
        g.to(loop, {timeScale: dir * Math.min(6, 1 + Math.abs(v) / 250), duration:.25, overwrite:true,
          onComplete: () => g.to(loop, {timeScale: dir, duration:1.2, ease:'power2.out'})});
      }});
    }

    /* TÍTULOS: palavras sobem de dentro de uma máscara */
    if(Split){
      g.utils.toArray('.band h2, .x3d h2').forEach(h => {
        if(h.closest('.form') || h.closest('.big-cta')) return;
        const sp = new Split(h, {type:'lines,words', mask:'lines', linesClass:'sl'});
        g.from(sp.words, {yPercent:110, duration:.85, ease:'power4.out', stagger:.05, scrollTrigger:{trigger:h, start:'top 85%', once:true}});
      });
    }

    /* 3D: seção fixada; a rolagem explode o retentor, destaca cada parte e troca as linhas */
    const steps = g.utils.toArray('.steps li');
    const lbls = {case:document.getElementById('lb-case'), rubber:document.getElementById('lb-rubber'), spring:document.getElementById('lb-spring')};
    const lineName = document.getElementById('line-name');
    let cur = -1;
    const setStep = n => {
      if(n === cur) return; cur = n;
      steps.forEach((li, i) => li.classList.toggle('on', i === n));
      lbls.case && lbls.case.classList.toggle('on', n === 0);
      lbls.rubber && lbls.rubber.classList.toggle('on', n === 1);
      lbls.spring && lbls.spring.classList.toggle('on', n === 2);
      root.classList.toggle('x3d-lines', n === 3);
    };
    setStep(0);
    const tl = g.timeline({defaults:{ease:'power2.inOut'}, scrollTrigger:{
      trigger:'#tecnologia', start:'top top', end:'+=260%', pin:'.x3d-pin', scrub:1, anticipatePin:1,
      onUpdate: self => { const p = self.progress; setStep(p < .24 ? 0 : p < .45 ? 1 : p < .64 ? 2 : 3); }
    }});
    tl.to(SEAL, {explode:1, tilt:.95, duration:2})
      .to(SEAL, {spin:'+=1.4', duration:2}, 0)
      .to(SEAL, {explode:.25, tilt:.55, duration:1})
      .to(SEAL, {color:5, duration:3, ease:'none', onUpdate:() => { if(lineName) lineName.textContent = names[Math.round(SEAL.color) % 6]; }});

    /* VITRINE: a imagem cresce de dentro de um recorte */
    g.fromTo('#stage', {clipPath:'inset(12% 12% 12% 12% round 28px)', scale:.92}, {clipPath:'inset(0% 0% 0% 0% round 28px)', scale:1, ease:'none',
      scrollTrigger:{trigger:'#stage', start:'top 95%', end:'top 45%', scrub:.6}});

    /* SEGMENTOS: blocos entram em lote, girando em 3D */
    g.set('.tile', {transformPerspective:900});
    ST.batch('.tile', {start:'top 90%', once:true, onEnter: batch => g.fromTo(batch,
      {y:70, rotateX:-28, autoAlpha:0}, {y:0, rotateX:0, autoAlpha:1, duration:1, ease:'power3.out', stagger:{each:.09}})});

    /* PARCERIA: logos se encontram conforme a rolagem */
    g.fromTo('#meet', {'--p':1}, {'--p':0, ease:'none', scrollTrigger:{trigger:'#meet', start:'top 92%', end:'center 52%', scrub:.8}});
    ST.batch('.pillar', {start:'top 90%', once:true, onEnter: b => g.fromTo(b, {y:50, autoAlpha:0}, {y:0, autoAlpha:1, duration:.8, ease:'power3.out', stagger:.1})});

    /* ESTOQUE */
    ST.batch('.fam > div', {start:'top 92%', once:true, onEnter: b => g.fromTo(b, {x:80, autoAlpha:0}, {x:0, autoAlpha:1, duration:.8, ease:'power3.out', stagger:.08})});

    /* CTA: abre como uma cortina */
    g.fromTo('.big-cta', {clipPath:'inset(18% 10% 18% 10% round 80px)'}, {clipPath:'inset(0% 0% 0% 0% round 32px)', ease:'none',
      scrollTrigger:{trigger:'.big-cta', start:'top 95%', end:'top 50%', scrub:.6}});

    /* BOTÕES MAGNÉTICOS (só com mouse) */
    if(desk && matchMedia('(pointer:fine)').matches){
      g.utils.toArray('.hero .btn, .big-cta .btn, .nav .btn').forEach(b => {
        const qx = g.quickTo(b, 'x', {duration:.4, ease:'power3.out'}), qy = g.quickTo(b, 'y', {duration:.4, ease:'power3.out'});
        b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .25); qy((e.clientY - r.top - r.height / 2) * .35); });
        b.addEventListener('pointerleave', () => { qx(0); qy(0); });
      });
    }
    return () => { setStep(-1); };
  });

  addEventListener('load', () => ST.refresh());
  document.fonts && document.fonts.ready.then(() => ST.refresh());
})();
