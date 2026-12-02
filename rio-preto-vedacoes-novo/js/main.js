{
  const WA = '551733029000';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const waLink = txt => `https://wa.me/${WA}?text=${encodeURIComponent(txt)}`;

  /* ---------- Equipe ---------- */
  const team = {
    tele: [['Andréa','Gerente comercial','andrea'],['Neto','Vendedor','neto'],['David','Vendedor','david'],['Norair','Vendedor','norair'],['Vinícius','Vendedor','vinicius'],['Fernando','Vendedor','fernando'],['Bruno','Vendedor','bruno']],
    balcao: [['Felipe','Supervisor de vendas','felipe'],['Eduardo','Vendedor','eduardo'],['Gabriel','Vendedor','gabriel'],['Rony','Vendedor','rony'],['Victor','Vendedor','victor'],['Duran','Vendedor','duram'],['Thiago','Vendedor','']],
    outros: [['Kelly','Financeiro','kelly'],['Décio','Tecnologia da informação','decio'],['Cristiane','Faturamento','cristiane'],['Lucas','Faturamento','lucas']]
  };
  for (const [k, list] of Object.entries(team)) {
    $('#team-' + k).innerHTML = list.map(([n, r, f]) => `
      <article class="person">
        <div class="who">${f ? `<img src="img/team-${f}.jpg" alt="Foto de ${esc(n)}" width="64" height="64" loading="lazy">` : `<span class="avatar" aria-hidden="true">${esc(n[0])}</span>`}<div><h4>${esc(n)}</h4><small>${esc(r)}</small></div></div>
        <a class="btn wa" href="${waLink(`Olá ${n}! Vim pelo site da Rio Preto Vedações.`)}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>WhatsApp</a>
      </article>`).join('');
  }

  /* Abas com pílula deslizante */
  const tabs = $$('[role=tab]'), pill = $('.tabs .pill');
  const movePill = t => { pill.style.left = t.offsetLeft + 'px'; pill.style.width = t.offsetWidth + 'px'; };
  const select = t => {
    tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !on; });
    movePill(t);
    if (window.gsap && !reduce) gsap.from($$('#' + t.getAttribute('aria-controls') + ' .person'), { y: 16, autoAlpha: 0, filter: 'blur(4px)', duration: .45, stagger: .04, ease: 'power3.out', clearProps: 'filter' });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
    });
  });
  requestAnimationFrame(() => movePill(tabs[0]));
  new ResizeObserver(() => movePill($('[role=tab][aria-selected=true]'))).observe($('.tabs'));

  /* ---------- Instagram ---------- */
  const ig = [
    ['ig-05','Na RPV tem: kit ferramenta para montagem'],['ig-14','RPV na Fenatran 2026'],['ig-11','Capacitação técnica na RPV com a Hydraco'],
    ['ig-12','Na RPV tem: válvula fim de curso pneumática'],['ig-07','Na RPV tem: kit ferramenta para desmontagem'],['ig-10','Treinamento exclusivo da Hydraco na RPV'],
    ['ig-04','Tomadas de força e eixos prolongadores Marrucci'],['ig-06','Bombas hidráulicas Marrucci'],['ig-01','Comandos hidráulicos monobloco'],['ig-03','Bomba hidráulica Medal'],['ig-00','Reservatórios hidráulicos']
  ];
  const igEl = $('#ig');
  igEl.innerHTML = ig.map(([f, a]) => `<a href="https://www.instagram.com/riopretovedacoes/" target="_blank" rel="noopener"><img src="img/${f}.jpg" alt="${esc(a)}" loading="lazy"></a>`).join('');
  const igStep = d => igEl.scrollBy({ left: d * (igEl.firstElementChild.offsetWidth + 14), behavior: reduce ? 'auto' : 'smooth' });
  $('#igPrev').addEventListener('click', () => igStep(-1));
  $('#igNext').addEventListener('click', () => igStep(1));
  igEl.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); igStep(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); igStep(-1); } });

  /* ---------- Formulário → WhatsApp ---------- */
  const form = $('#form'), done = $('#done');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const nome = form.nome;
    if (!d.nome.trim()) { nome.focus(); nome.setCustomValidity('Informe seu nome'); nome.reportValidity(); return; }
    nome.setCustomValidity('');
    const txt = `Olá! Meu nome é ${d.nome.trim()}.` + (d.whats ? `\nWhatsApp: ${d.whats}` : '') + (d.email ? `\nE-mail: ${d.email}` : '') + (d.msg ? `\n\n${d.msg}` : '');
    done.innerHTML = `Mensagem pronta! <a href="${waLink(txt)}" target="_blank" rel="noopener">Toque aqui para abrir o WhatsApp</a> e enviar para a nossa central.`;
    done.classList.add('show');
  });

  /* ---------- Menu ---------- */
  const burger = $('#burger');
  const setMenu = open => { document.body.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* Cabeçalho sólido + link ativo */
  const top = $('#top');
  const onScroll = () => top.classList.toggle('solid', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const links = $$('.nav a');
  const spy = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* Anos de mercado */
  const anos = new Date().getFullYear() - 2009;
  const badge = $('.badge [data-count]'); if (badge) { badge.dataset.count = anos; badge.textContent = anos; }
  $('#y').textContent = new Date().getFullYear();

  /* ---------- GSAP (v2) ---------- */
  const fmt = n => Math.round(n).toLocaleString('pt-BR');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Divide o texto em palavras mascaradas, mantendo spans internos (chrome/blue)
  const splitWords = el => {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.append(' '); return; }
            const o = document.createElement('span'); o.className = 'sl';
            const i = document.createElement('span'); i.className = 'sw'; i.textContent = w;
            o.append(i); frag.append(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.classList.contains('chrome')) {
          const o = document.createElement('span'); o.className = 'sl'; n.replaceWith(o); o.append(n); n.classList.add('sw');
        } else if (n.nodeType === 1 && n.tagName !== 'BR' && !n.classList.contains('rot')) walk(n);
      });
    };
    walk(el); el.classList.add('split');
    return $$('.sw', el);
  };
  const splitChars = (el, text) => { el.innerHTML = text.split(' ').map(w => `<span class="wd">${[...w].map(c => `<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' '); return $$('.ch', el); };

  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    // Animações em loop só rodam quando a seção está visível (economiza CPU/GPU)
    const loops = [];
    const loop = (tw, trigger) => { loops.push([tw, trigger]); return tw; };
    const bindLoops = () => loops.forEach(([tw, trg]) => { tw.pause(); ScrollTrigger.create({ trigger: trg, start: 'top bottom', end: 'bottom top', onToggle: st => st.isActive ? tw.play() : tw.pause() }); });
    window.rpvIntro = { v: 0 };

    /* Barra de progresso */
    gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    /* Cursor personalizado */
    if (fine) {
      const cur = $('#cursor');
      const cx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3.out' }), cy = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3.out' });
      addEventListener('pointermove', e => { cx(e.clientX); cy(e.clientY); }, { passive: true });
      document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.hs-card,.prod,input,textarea')));
    }

    /* Botões magnéticos */
    if (fine) $$('.magnetic').forEach(b => {
      const xT = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3.out' }), yT = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3.out' });
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); xT((e.clientX - r.left - r.width / 2) * 0.3); yT((e.clientY - r.top - r.height / 2) * 0.4); });
      b.addEventListener('pointerleave', () => { gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.4)' }); });
    });

    /* Títulos: palavras sobem de dentro da máscara */
    const heroH1 = $('.hero h1');
    $$('[data-split]').forEach(h => {
      const words = splitWords(h);
      if (h === heroH1) return;
      gsap.from(words, { yPercent: 115, rotate: 4, duration: 0.9, ease: 'power4.out', stagger: 0.05, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });

    /* Tela de abertura + entrada do hero */
    const heroWords = $$('.sw', heroH1);
    const rest = $$('[data-hero]').filter(e => e !== heroH1);
    gsap.set(rest, { autoAlpha: 0, y: 26 });
    gsap.set(heroWords, { yPercent: 115 });
    gsap.set('.stage .tag', { autoAlpha: 0, scale: 0.85 });
    const n = { v: 0 }, nEl = $('#loaderN');
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro
      .to('.loader-ring circle', { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.12 })
      .to(n, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => nEl.textContent = Math.round(n.v) }, 0)
      .to('.loader img', { autoAlpha: 1, y: 0, duration: 0.6 }, 0.35)
      .to('.loader-ring', { rotate: 270, duration: 1.3, ease: 'power2.inOut' }, 0)
      .to('.curtain', { scaleY: 1, duration: 0.55, ease: 'power4.inOut', stagger: 0.08 }, '+=0.1')
      .set('.loader-in', { autoAlpha: 0 })
      .set('.loader', { background: 'transparent' })
      .set('.curtain', { transformOrigin: 'top' })
      .to('.curtain', { scaleY: 0, duration: 0.6, ease: 'power4.inOut', stagger: -0.08 })
      .set('#loader', { display: 'none' })
      .to(window.rpvIntro, { v: 1, duration: 1.6, ease: 'elastic.out(1,0.55)' }, '-=0.5')
      .to(heroWords, { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.07 }, '<')
      .to(rest, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09 }, '<0.25')
      .to('.stage .tag', { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(2)' }, '<0.3')
      .fromTo('.hero .swoosh path', { strokeDasharray: 2400, strokeDashoffset: 2400 }, { strokeDashoffset: 0, duration: 1.6, stagger: 0.12, ease: 'power2.inOut' }, '<');
    loop(gsap.to('.stage .tag', { y: i => (i % 2 ? 8 : -8), duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }), '.hero');

    /* Palavra rotativa do título */
    const phrases = ['máquina rodando.', 'trator colhendo.', 'obra andando.', 'indústria produzindo.', 'frota na estrada.'];
    const rotBlue = $('#rot .blue'); let pi = 0;
    splitChars(rotBlue, phrases[0]);
    const swap = () => {
      const old = $$('.ch', rotBlue);
      gsap.to(old, { yPercent: -110, autoAlpha: 0, duration: 0.35, ease: 'power2.in', stagger: 0.015, onComplete: () => {
        pi = (pi + 1) % phrases.length;
        const nu = splitChars(rotBlue, phrases[pi]);
        gsap.from(nu, { yPercent: 110, autoAlpha: 0, duration: 0.55, ease: 'power3.out', stagger: 0.02 });
      } });
    };
    intro.call(() => setInterval(() => { if (!document.hidden) swap(); }, 2800));

    /* Contadores */
    $$('[data-count]').forEach(el => {
      if (el.dataset.plain !== undefined) return;
      const end = +el.dataset.count, o = { v: 0 };
      gsap.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true }, onUpdate: () => el.textContent = fmt(o.v) });
    });

    /* Revelação em lote */
    gsap.set('[data-reveal]', { autoAlpha: 0, y: 30 });
    ScrollTrigger.batch('[data-reveal]', { start: 'top 90%', once: true,
      onEnter: b => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.08, ease: 'power3.out', overwrite: true }) });

    /* Hero: foto e anéis com parallax ao sair */
    gsap.to('.hero .photo', { yPercent: 22, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero .grid > div:first-child', { yPercent: -12, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });

    /* Ticker reage à velocidade da rolagem */
    const skew = gsap.quickTo('.ticker .row', 'skewX', { duration: 0.4, ease: 'power3.out' });
    ScrollTrigger.create({ onUpdate: st => skew(gsap.utils.clamp(-12, 12, st.getVelocity() / -250)) });

    const mm = gsap.matchMedia();
    mm.add({ desk: '(min-width: 901px)', mob: '(max-width: 900px)' }, ctx => {
      const { desk } = ctx.conditions;

      /* Segmentos: rolagem horizontal fixada */
      if (desk) {
        const track = $('#hsTrack');
        const dist = () => track.scrollWidth - innerWidth + 40;
        const tween = gsap.to(track, { x: () => -dist(), ease: 'none',
          scrollTrigger: { id: 'hs', trigger: '.hscroll', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.4, invalidateOnRefresh: true,
            onUpdate: st => gsap.set('#hsBar', { scaleX: st.progress }) } });
        $$('.hs-card img').forEach(img => gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }));
        $$('.hs-txt').forEach(t => gsap.from(t.children, { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: t.parentElement, containerAnimation: tween, start: 'left 85%', once: true } }));
      } else {
        gsap.from('.hs-card', { y: 40, autoAlpha: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '#hsTrack', start: 'top 85%', once: true } });
      }

      /* Cilindro: história em 3 passos guiada pela rolagem */
      const steps = $$('.steps li'), label = $('#gLabel');
      const setStep = k => steps.forEach((li, i) => li.classList.toggle('on', i === k));
      const tl = gsap.timeline({ scrollTrigger: desk
        ? { trigger: '.story', start: 'top top', end: '+=220%', pin: true, scrub: 0.4,
            onUpdate: st => { const k = st.progress < 0.34 ? 0 : st.progress < 0.67 ? 1 : 2; setStep(k); label.textContent = k === 2 ? 'pressão ideal' : k === 1 ? 'trocando a vedação' : 'pressão baixa'; } }
        : { trigger: '.cyl', start: 'top 75%', end: 'bottom 25%', scrub: 0.4,
            onUpdate: st => { const k = st.progress < 0.34 ? 0 : st.progress < 0.67 ? 1 : 2; setStep(k); label.textContent = k === 2 ? 'pressão ideal' : k === 1 ? 'trocando a vedação' : 'pressão baixa'; } } });
      tl.to('#drops circle', { y: 70, autoAlpha: 0, stagger: 0.1, duration: 1, ease: 'power1.in' })
        .to('#piston', { x: -30, duration: 1, ease: 'sine.inOut' }, 0)
        .to('#needle', { rotate: -90, transformOrigin: '50% 100%', duration: 1 }, 0)
        .to(['#seal1', '#seal2'], { fill: '#1580be', duration: 0.6, stagger: 0.15 }, 1)
        .fromTo(['#seal1', '#seal2'], { scaleY: 1.12, transformOrigin: '50% 50%' }, { scaleY: 1, duration: 0.5, ease: 'back.out(3)', stagger: 0.15 }, 1.1)
        .to('#piston', { x: 150, duration: 1.4, ease: 'power2.inOut' }, 2)
        .to('#oil', { attr: { width: 350 }, duration: 1.4, ease: 'power2.inOut' }, 2)
        .to('#needle', { rotate: 75, transformOrigin: '50% 100%', duration: 1.4, ease: 'power2.out' }, 2)
        .to('#gArc', { strokeDashoffset: 0.05, duration: 1.4 }, 2)
        .fromTo('#okBadge', { scale: 0, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2.5)' }, 3.1);
      gsap.set('#needle', { rotate: -110, transformOrigin: '50% 100%' });
    });

    /* Ícones animados dos segmentos: desenho do traço + movimento contínuo */
    $$('.hs-ic').forEach(svg => {
      const paths = $$('.d', svg);
      paths.forEach(p => { const L = p.getTotalLength ? p.getTotalLength() : 200; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
      const i = $$('.hs-ic').indexOf(svg);
      ScrollTrigger.create({ trigger: '.hscroll', start: 'top 75%', once: true,
        onEnter: () => gsap.to(paths, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.06, delay: i * 0.25 }) });
      const k = svg.dataset.ic, q = s => svg.querySelectorAll(s);
      const sec = '.hscroll';
      if (k === 'hid') { loop(gsap.to(q('.rod'), { x: 10, duration: 0.9, ease: 'power2.inOut', yoyo: true, repeat: -1 }), sec); loop(gsap.to(q('.pulse'), { opacity: 0.2, y: -4, duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut' }), sec); }
      if (k === 'agr') { loop(gsap.to(q('.w1'), { rotate: 360, svgOrigin: '38 80', duration: 2.2, ease: 'none', repeat: -1 }), sec); loop(gsap.to(q('.w2'), { rotate: 360, svgOrigin: '88 86', duration: 1.3, ease: 'none', repeat: -1 }), sec); loop(gsap.to(q('.smoke'), { y: -6, opacity: 0.2, duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut' }), sec); loop(gsap.to(svg, { y: -2, duration: 0.25, yoyo: true, repeat: -1, ease: 'sine.inOut' }), sec); }
      if (k === 'aut') { loop(gsap.to(q('.wheel'), { rotate: 28, svgOrigin: '60 60', duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: -1, repeatDelay: 0.2 }), sec); loop(gsap.to(q('.spd'), { opacity: 0.25, duration: 0.6, yoyo: true, repeat: -1 }), sec); }
      if (k === 'con') { loop(gsap.to(q('.arm'), { rotate: -10, svgOrigin: '58 70', duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }), sec); loop(gsap.to(q('.bucket'), { rotate: 22, svgOrigin: '100 50', duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }), sec); }
      if (k === 'ind') { loop(gsap.to(q('.gear'), { rotate: 360, svgOrigin: '98 22', duration: 4, ease: 'none', repeat: -1 }), sec); loop(gsap.fromTo(q('.smk circle'), { y: 6, opacity: 0, scale: 0.6 }, { y: -12, opacity: 1, scale: 1.4, duration: 1.8, ease: 'sine.out', stagger: 0.6, repeat: -1 }), sec); }
    });

    /* Ícones de produtos e catálogos: traço desenhado + giro/flutuação */
    $$('.aic').forEach(svg => {
      const paths = $$('.d', svg);
      paths.forEach(p => { let L = 160; try { L = Math.ceil(p.getTotalLength()); } catch (e) {} p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
      gsap.to(paths, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', stagger: 0.12, scrollTrigger: { trigger: svg, start: 'top 92%', once: true } });
      if (svg.dataset.spin === '1') loop(gsap.to(svg, { rotate: 360, duration: 14, ease: 'none', repeat: -1, transformOrigin: '50% 50%' }), svg.closest('section'));
      else loop(gsap.to(svg, { y: -3, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }), svg.closest('section'));
    });

    /* Fotos do Quem Somos: revelação por máscara + parallax */
    gsap.from('.about .pics img', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut', stagger: 0.2, scrollTrigger: { trigger: '.about .pics', start: 'top 80%', once: true } });
    gsap.from('.about .badge', { scale: 0.6, autoAlpha: 0, duration: 0.8, ease: 'back.out(2)', delay: 0.6, scrollTrigger: { trigger: '.about .pics', start: 'top 80%', once: true } });
    gsap.to('.about .p2', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* Produtos: inclinação 3D seguindo o ponteiro */
    if (fine) $$('.prod').forEach(c => {
      const rx = gsap.quickTo(c, 'rotationX', { duration: 0.5, ease: 'power3.out' }), ry = gsap.quickTo(c, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 12); rx(-((e.clientY - r.top) / r.height - 0.5) * 12); });
      c.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
    $$('.prod .ic').forEach(ic => gsap.from(ic, { rotate: -90, scale: 0.4, duration: 0.9, ease: 'back.out(2)', scrollTrigger: { trigger: ic, start: 'top 90%', once: true } }));

    /* Catálogos: cartões se espalham */
    gsap.fromTo('.cat', { y: 80, rotate: i => (i % 2 ? 4 : -4), autoAlpha: 0 }, { y: 0, rotate: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, clearProps: 'transform', scrollTrigger: { trigger: '.cat-list', start: 'top 85%', once: true } });
    gsap.fromTo('.cat-main', { clipPath: 'inset(0% 0% 100% 0% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.1, ease: 'power4.inOut', scrollTrigger: { trigger: '.cat-main', start: 'top 85%', once: true } });
    gsap.to('.cat-main .rings', { rotate: 160, ease: 'none', scrollTrigger: { trigger: '#catalogos', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* Parceiros: marquee infinito que acelera com a rolagem */
    const row = $('.logos-row'); row.innerHTML += row.innerHTML;
    $$('a', row).slice(row.children.length / 2).forEach(a => { a.setAttribute('aria-hidden', 'true'); a.tabIndex = -1; });
    const marq = loop(gsap.to(row, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 }), '#parceiros');
    row.addEventListener('pointerenter', () => gsap.to(marq, { timeScale: 0.15, duration: 0.5 }));
    row.addEventListener('pointerleave', () => gsap.to(marq, { timeScale: 1, duration: 0.5 }));
    let velT; ScrollTrigger.create({ trigger: '#parceiros', onUpdate: st => { marq.timeScale(1 + Math.min(Math.abs(st.getVelocity()) / 500, 4)); clearTimeout(velT); velT = setTimeout(() => gsap.to(marq, { timeScale: 1, duration: 0.8 }), 120); } });

    /* Instagram: cartões entram em leque */
    gsap.from('#ig a', { x: 120, rotate: 6, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: '#ig', start: 'top 85%', once: true } });

    /* Equipe e chamada */
    gsap.from('#team-tele .person', { y: 30, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06, scrollTrigger: { trigger: '#team-tele', start: 'top 88%', once: true } });
    gsap.from('.cta-in', { scale: 0.92, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.cta-band', start: 'top 90%', once: true } });
    loop(gsap.to('.cta-ic', { scale: 1.08, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }), '.cta-band');

    /* Rodapé: palavra gigante letra a letra */
    const big = $('.bigword');
    gsap.from(splitChars(big, big.textContent), { yPercent: 100, autoAlpha: 0, duration: 0.8, ease: 'power4.out', stagger: 0.025, scrollTrigger: { trigger: big, start: 'top 95%', once: true } });

    bindLoops();
    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    document.documentElement.classList.remove('js-anim');
  }
}
