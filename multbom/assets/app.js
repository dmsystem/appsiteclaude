/* MultBom — proposta de redesign (JS sem dependências) */
(function(){
const MB={
  tel:"(17) 3217-7572",telLink:"tel:+551732177572",wpp:"551732177572",
  email:"online@multbom.com.br",rh:"rh@multbom.com.br",
  end:"Estr. Vicinal João Parise, 1250 – Brejo Alegre, São José do Rio Preto – SP, 15062-626",
  fb:"https://www.facebook.com/multbom",ig:"https://www.instagram.com/multbom",yt:"https://www.youtube.com/@Multbom",
  logo:"https://multbom.com.br/img/layout/logo.png",grupo:"https://chat.whatsapp.com/JpCT794Kr9HHWTxnPMZONz",slogan:"Feito por quem entende. Usado por quem confia.",
  map:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3728.9084859681516!2d-49.337356!3d-20.835401599999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94bdacee55933365%3A0x50ad23e9d5ad06cb!2sMultbom!5e0!3m2!1spt-BR!2sbr!4v1741436604815!5m2!1spt-BR!2sbr"
};
const IMG="https://multbom.com.br/img/posts/postagens/";
MB.marcas=[
  {n:"MultBom",img:IMG+"202503031258575094/600/17533016062025.jpg",d:"A marca da casa: panos, sacos, tapetes, utilidades e tudo para a limpeza do dia a dia."},
  {n:"Santa Maria",img:IMG+"20250616174430284/600/17475316062025.jpg",d:"Tradição e confiança que acompanham a MultBom na liderança do mercado."},
  {n:"Use It",img:IMG+"202506131621561369/600/17511816062025.jpg",d:"Higiene pessoal: algodão hidrófilo e hastes flexíveis para o cuidado diário."},
  {n:"Bilisko",img:IMG+"20250924162324489/600/16232424092025.jpg",d:"Petiscos para cães e gatos, com sabores que os pets amam."},
  {n:"White Paper",img:IMG+"202509241734062757/600/17340624092025.jpg",d:"Guardanapos de papel com qualidade para mesa e food service."}
];
MB.posts=[
  {t:"Novembro Azul",u:"https://multbom.com.br/post/novembro-azul/155",img:"",e:"Um mês dedicado à conscientização sobre a saúde do homem. Cuidar de si também é rotina.",d:"Nov 2026",tg:"Saúde"},
  {t:"Outubro Rosa",u:"https://multbom.com.br/post/outubro-rosa/153",img:IMG+"202610191844543386/400/18480129102026.jpg",e:"A importância da conscientização e do cuidado com a saúde da mulher.",d:"Out 2026",tg:"Saúde"},
  {t:"Panos bordados e sacos alvejados: praticidade que faz diferença",u:"https://multbom.com.br/post/panos-bordados-e-sacos-alvejados-praticidade-que-faz-diferena-na-rotina/150",img:IMG+"202609291332363457/400/13363629092026.jpg",e:"Conheça as funcionalidades desses dois produtos e como pequenos detalhes tornam a limpeza mais prática.",d:"Set 2026",tg:"Dicas"},
  {t:"Como escolher o tapete ideal",u:"https://multbom.com.br/post/o-detalhe-que-transforma-a-decorao-como-escolher-o-tapete-ideal/148",img:IMG+"202609151215401599/400/12154015092026.jpg",e:"Mais do que preencher um espaço, o tapete traz aconchego, personalidade e equilíbrio ao ambiente.",d:"Set 2026",tg:"Decoração"},
  {t:"Esteiras de tear: o detalhe que transforma a decoração",u:"https://multbom.com.br/post/esteiras-de-tear-o-detalhe-que-transforma-a-decorao/147",img:IMG+"202609111358312579/400/13583111092026.jpg",e:"Leveza, equilíbrio e aquele destaque que faltava à decoração.",d:"Set 2026",tg:"Decoração"},
  {t:"Pano de limpeza: você está usando o tipo certo?",u:"https://multbom.com.br/post/pano-de-limpeza-voc-est-usando-o-tipo-certo-para-cada-tarefa/146",img:IMG+"20260910194941287/400/20041910092026.jpg",e:"Na hora da limpeza, é comum pensar que qualquer pano serve. Veja o pano certo para cada tarefa.",d:"Set 2026",tg:"Dicas"},
  {t:"A inovação por trás dos produtos MultBom",u:"https://multbom.com.br/post/15/a-inovao-por-trs-dos-produtos-de-limpeza-multbom",img:IMG+"20250303130712457/400/13071203032025.jpg",e:"A MultBom se destaca no mercado pela constante busca por inovação.",d:"Mar 2025",tg:"Institucional"},
  {t:"Produtos MultBom: a escolha certa para o seu lar",u:"https://multbom.com.br/post/14/produtos-de-limpeza-multbom-a-escolha-certa-para-o-seu-lar",img:IMG+"202503031305171398/400/13051703032025.jpg",e:"Quando se trata de manter a casa limpa e organizada, os produtos certos fazem toda a diferença.",d:"Mar 2025",tg:"Dicas"},
  {t:"A expansão da MultBom: conquistar o Brasil e além",u:"https://multbom.com.br/post/13/a-expanso-da-multbom-conquistar-o-brasil-e-alm",img:IMG+"202503031304161068/400/13041603032025.jpg",e:"A MultBom sempre esteve comprometida com o crescimento e a inovação.",d:"Mar 2025",tg:"Institucional"}
];
MB.ambientes=[["Cozinha","🍽️"],["Banheiro","🛁"],["Lavanderia","🧺"],["Quarto","🛏️"],["Carro","🚗"],["Cães e Gatos","🐾"],["Para Todos","✨"]];
window.MB=MB;

const ic={
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
  left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m15 6-6 6 6 6"/></svg>',
  right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m9 6 6 6-6 6"/></svg>',
  bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V7a3 3 0 0 1 6 0v4"/><path d="M5 9h14l-1 11H6z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  wpp:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2s9.8 4.4 9.8 9.8-4.4 9.8-9.8 9.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z"/></svg>',
  fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6c0-.9.6-1 1-1h2V1.1L14.2 1C11 1 10.3 3.4 10.3 4.9V8H8v4h2.3v11H14V12h3.1l.4-4z"/></svg>',
  ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  yt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z"/></svg>'
};
window.MBic=ic;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wa=(t)=>"https://wa.me/"+MB.wpp+"?text="+encodeURIComponent(t);
MB.wa=wa;MB.esc=esc;
const initials=n=>n.replace(/MultBom|Multbom/g,"").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase();
window.mbImgErr=function(el){const d=document.createElement("div");d.className="ph";d.textContent=el.dataset.ini||"MB";el.replaceWith(d)};

/* layout */
const page=document.body.dataset.page||"";
const links=[["index.html","Início","home"],["sobre.html","Sobre","sobre"],["marcas.html","Marcas","marcas"],["produtos.html","Produtos","produtos"],["onde-comprar.html","Onde comprar","onde"],["blog.html","Blog","blog"],["contato.html","Contato","contato"]];
const navHTML=links.map(([h,t,k])=>k==="marcas"
  ?`<div class="dd"><a href="${h}" class="${page===k?"on":""}">${t} ${ic.chev}</a><div class="mega">${MB.marcas.map(m=>`<a href="produtos.html?marca=${encodeURIComponent(m.n)}"><img src="${m.img}" alt="${m.n}" loading="lazy">${m.n}</a>`).join("")}</div></div>`
  :`<a href="${h}" class="${page===k?"on":""}">${t}</a>`).join("");
const logoHTML=`<a href="index.html" class="logo" aria-label="MultBom"><img class="lg" src="${MB.logo}" alt="MultBom" onerror="this.outerHTML='<span class=mk>M</span><span>Mult<b>Bom</b></span>'"></a>`;
document.body.insertAdjacentHTML("afterbegin",`
<div class="aviso">Prévia criada pela <b>ImpulzAI Tecnologia</b> para MultBom. Este ainda não é o site oficial da empresa.</div>
<header class="hd">
  <div class="hd-top"><div class="w">
    <div class="info"><span>${ic.phone}<a href="${MB.telLink}">${MB.tel}</a></span><span class="hide">${ic.mail}<a href="mailto:${MB.email}">${MB.email}</a></span><span class="hide">${ic.pin}São José do Rio Preto – SP</span></div>
    <div class="soc"><a href="trabalhe-conosco.html">Trabalhe conosco</a><a href="${MB.fb}" target="_blank" rel="noopener" aria-label="Facebook">${ic.fb}</a><a href="${MB.ig}" target="_blank" rel="noopener" aria-label="Instagram">${ic.ig}</a><a href="${MB.yt}" target="_blank" rel="noopener" aria-label="YouTube">${ic.yt}</a></div>
  </div></div>
  <div class="hd-main"><div class="w">
    ${logoHTML}
    <nav class="nav">${navHTML}</nav>
    <div class="hd-cta">
      <button class="qbtn" id="qOpen" aria-label="Lista de orçamento">${ic.bag}<i id="qCount">0</i></button>
      <a class="btn btn-p btn-sm" href="onde-comprar.html#revenda">Seja revendedor</a>
      <button class="burger" id="bOpen" aria-label="Menu">${ic.menu}</button>
    </div>
  </div></div>
</header>
<div class="drawer" id="drawer"><div class="ov" data-close></div><div class="pn"><button class="x" data-close>×</button>${links.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}<a href="trabalhe-conosco.html">Trabalhe conosco</a><a class="btn btn-w" href="${wa("Olá! Gostaria de saber mais sobre os produtos MultBom.")}" target="_blank" rel="noopener">${ic.wpp} Falar no WhatsApp</a></div></div>`);

document.body.insertAdjacentHTML("beforeend",`
<footer class="ft"><div class="w">
  <div class="g">
    <div>${logoHTML}<p class="about"><b style="color:#fff">${MB.slogan}</b><br>Desde 2005 entregando produtos de excelência, com máquinas modernas, frota própria e uma equipe que veste a camisa. Presente em SP, MG, MS e GO.</p>
      <div class="soc"><a href="${MB.fb}" target="_blank" rel="noopener" aria-label="Facebook">${ic.fb}</a><a href="${MB.ig}" target="_blank" rel="noopener" aria-label="Instagram">${ic.ig}</a><a href="${MB.yt}" target="_blank" rel="noopener" aria-label="YouTube">${ic.yt}</a></div></div>
    <div><h5>Navegação</h5><ul>${links.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join("")}<li><a href="trabalhe-conosco.html">Trabalhe conosco</a></li></ul></div>
    <div><h5>Categorias</h5><ul>${["Limpeza","Tapetes e Passadeiras","Bazar","Higiene Pessoal","Pet"].map(c=>`<li><a href="produtos.html?categoria=${encodeURIComponent(c)}">${c}</a></li>`).join("")}</ul></div>
    <div><h5>Fale com a gente</h5><ul><li><a href="${MB.telLink}">${MB.tel}</a></li><li><a href="${wa("Olá! Gostaria de saber mais sobre os produtos MultBom.")}" target="_blank" rel="noopener">WhatsApp comercial</a></li><li><a href="${MB.grupo}" target="_blank" rel="noopener">Grupo de ofertas no WhatsApp</a></li><li><a href="mailto:${MB.email}">${MB.email}</a></li><li>${MB.end}</li></ul></div>
  </div>
  <div class="bt"><span>© ${new Date().getFullYear()} MultBom – Excelência em produtos de limpeza desde 2005.</span><span><a href="https://multbom.com.br/politica-privacidade" target="_blank" rel="noopener">Política de privacidade</a></span></div>
  <div class="big">MultBom</div>
</div></footer>
<a class="wpp" href="${wa("Olá! Gostaria de saber mais sobre os produtos MultBom.")}" target="_blank" rel="noopener" aria-label="WhatsApp">${ic.wpp}</a>
<div class="qpanel" id="qpanel"><div class="ov" data-close></div><div class="pn">
  <div class="hd2"><div><h3>Lista de orçamento</h3><small style="color:var(--mu)">Monte seu pedido e envie direto ao comercial</small></div><button class="x" data-close>×</button></div>
  <div class="qlist" id="qlist"></div>
  <div class="qft" id="qft"></div>
</div></div>
<div class="modal" id="modal"><div class="ov" data-close></div><div class="bx" id="mbx"></div></div>
<div class="toast" id="toast"></div>
<div class="cookie" id="cookie"><div>Usamos cookies para melhorar o desempenho e a segurança do site. Saiba mais na nossa <a href="https://multbom.com.br/politica-privacidade" target="_blank" rel="noopener">Política de privacidade</a>.</div><button class="btn btn-d btn-sm" id="cOk">Entendi</button></div>`);

/* header scroll / drawer */
const drawer=$("#drawer");
$("#bOpen").onclick=()=>drawer.classList.add("on");
document.addEventListener("click",e=>{if(e.target.matches("[data-close]")){e.target.closest(".drawer,.qpanel,.modal").classList.remove("on");document.body.style.overflow=""}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$$(".drawer.on,.qpanel.on,.modal.on").forEach(x=>{x.classList.remove("on");document.body.style.overflow=""})});
try{if(!localStorage.getItem("mbCookie"))$("#cookie").classList.add("on")}catch(e){}
$("#cOk").onclick=()=>{$("#cookie").classList.remove("on");try{localStorage.setItem("mbCookie",1)}catch(e){}};

/* toast */
let tt;function toast(m){const t=$("#toast");t.innerHTML=ic.check.replace("<svg",'<svg width="18" height="18"')+m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2400)}
MB.toast=toast;

/* lista de orçamento */
const P=window.MB_PRODUTOS||[];const byId=id=>P.find(p=>p.id==id);MB.byId=byId;
let Q={};try{Q=JSON.parse(localStorage.getItem("mbQ")||"{}")}catch(e){}
function saveQ(){try{localStorage.setItem("mbQ",JSON.stringify(Q))}catch(e){}renderQ()}
function addQ(id,n=1){Q[id]=(Q[id]||0)+n;if(Q[id]<=0)delete Q[id];saveQ()}
MB.addQ=(id)=>{addQ(id);toast("Adicionado à lista de orçamento");const b=$("#qCount");b.animate([{transform:"scale(1.15)"},{transform:"scale(1)"}],{duration:200,easing:"cubic-bezier(.23,1,.32,1)"})};
function renderQ(){
  const ids=Object.keys(Q).filter(byId);const tot=ids.reduce((a,i)=>a+Q[i],0);
  const c=$("#qCount");c.textContent=tot;c.classList.toggle("on",tot>0);
  $("#qlist").innerHTML=ids.length?ids.map(i=>{const p=byId(i);return`<div class="qi"><img src="${p.img}" alt="" data-ini="${initials(p.nome)}" onerror="mbImgErr(this)"><div><h5>${esc(p.nome)}</h5><div class="qty"><button data-q="${i}" data-d="-1">−</button><span>${Q[i]}</span><button data-q="${i}" data-d="1">+</button><small style="color:var(--mu);margin-left:4px">fardos/cx</small></div></div><button class="rm" data-rm="${i}" aria-label="Remover">✕</button></div>`}).join("")
    :`<div class="qempty"><b>🧺</b>Sua lista está vazia.<br>Adicione produtos do catálogo para pedir um orçamento.</div>`;
  $("#qft").innerHTML=ids.length?`<a class="btn btn-w" target="_blank" rel="noopener" href="${wa("Olá, MultBom! Gostaria de um orçamento para:\n\n"+ids.map(i=>`• ${Q[i]}x ${byId(i).nome} (cód. site ${i})`).join("\n")+"\n\nAguardo retorno, obrigado!")}">${ic.wpp} Enviar orçamento pelo WhatsApp</a><button class="btn btn-o" id="qClr">Limpar lista</button>`:`<a class="btn btn-p" href="produtos.html">Ver catálogo ${ic.arrow}</a>`;
  const clr=$("#qClr");if(clr)clr.onclick=()=>{Q={};saveQ()};
}
$("#qlist").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(b)addQ(b.dataset.q,+b.dataset.d);const r=e.target.closest("[data-rm]");if(r){delete Q[r.dataset.rm];saveQ()}});
$("#qOpen").onclick=()=>{$("#qpanel").classList.add("on")};
renderQ();

/* cards de produto */
MB.card=(p)=>`<article class="pc rv"><span class="bdg">${esc(p.marca)}</span><div class="im" data-qv="${p.id}"><img src="${p.img}" alt="${esc(p.nome)}" loading="lazy" data-ini="${initials(p.nome)}" onerror="mbImgErr(this)"><span class="qv">Visualização rápida</span></div><div class="bd"><span class="ct">${esc(p.categoria)}</span><h3><a href="produto.html?id=${p.id}">${esc(p.nome)}</a></h3><div class="ac"><a class="btn btn-o" href="produto.html?id=${p.id}">Detalhes</a><button class="btn btn-d" data-add="${p.id}">${ic.plus.replace("<svg",'<svg width="16" height="16"')} Orçar</button></div></div></article>`;
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-add]");if(a){e.preventDefault();MB.addQ(a.dataset.add)}
  const q=e.target.closest("[data-qv]");if(q)openQV(q.dataset.qv);
  const t=e.target.closest(".thumbs img");if(t){const g=t.closest(".gal"),m=g.querySelector(":scope>img");m.classList.add("swap");setTimeout(()=>{m.src=t.src;m.onload=()=>m.classList.remove("swap")},120);$$(".thumbs img",g).forEach(x=>x.classList.toggle("on",x===t))}
});
MB.desc=p=>({
  "Limpeza":"Produto de limpeza MultBom com alto padrão de fabricação: resistente, eficiente e pensado para facilitar a rotina de casas, comércios e empresas.",
  "Tapetes e Passadeiras":"Peça que une decoração e funcionalidade: acabamento caprichado, cores que valorizam o ambiente e ótima durabilidade.",
  "Bazar":"Utilidade do dia a dia com a qualidade MultBom: prática, durável e com ótimo custo-benefício para o seu ponto de venda.",
  "Higiene Pessoal":"Cuidado pessoal com suavidade e segurança, ideal para toda a família.",
  "Pet":"Petisco saboroso e nutritivo para recompensar o seu melhor amigo."
}[p.categoria]||"");
MB.specs=p=>`<dl class="specs"><dt>Marca</dt><dd>${esc(p.marca)}</dd><dt>Categoria</dt><dd>${esc(p.categoria)}</dd><dt>Ambiente</dt><dd>${esc(p.ambiente)}</dd><dt>Venda</dt><dd>Atacado para revendas e empresas</dd></dl>`;
function openQV(id){const p=byId(id);if(!p)return;
  $("#mbx").innerHTML=`<button class="x" data-close>×</button><div class="gal"><img src="${p.img}" alt="${esc(p.nome)}" data-ini="${initials(p.nome)}" onerror="mbImgErr(this)">${p.imgs.length>1?`<div class="thumbs">${p.imgs.map((s,i)=>`<img src="${s}" class="${i?"":"on"}" alt="">`).join("")}</div>`:""}</div>
  <div class="inf"><span class="tag">${esc(p.categoria)}</span><h2 style="font-size:2rem">${esc(p.nome)}</h2><p style="color:var(--mu)">${MB.desc(p)}</p>${MB.specs(p)}
  <button class="btn btn-p" data-add="${p.id}">${ic.plus} Adicionar ao orçamento</button><a class="btn btn-w" target="_blank" rel="noopener" href="${wa("Olá! Tenho interesse no produto: "+p.nome)}">${ic.wpp} Consultar no WhatsApp</a><a class="btn btn-o" href="produto.html?id=${p.id}">Ver página do produto ${ic.arrow}</a></div>`;
  $("#modal").classList.add("on");document.body.style.overflow="hidden";
}
MB.openQV=openQV;

/* reveal + contadores */
MB.plural=(n,one,many)=>n+" "+(new Intl.PluralRules("pt-BR").select(n)==="one"?one:many);
MB.reveal=()=>{document.querySelectorAll(".grid").forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty("--i",i%8)));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});$$(".rv:not(.in)").forEach(el=>io.observe(el))};
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,to=+el.dataset.count,pre=el.dataset.pre||"",suf=el.dataset.suf||"";const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1600),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=pre+v+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);co.unobserve(el)}),{threshold:.5});
$$("[data-count]").forEach(el=>co.observe(el));

/* formulários -> WhatsApp / e-mail */
$$("form[data-wa],form[data-mail]").forEach(f=>f.addEventListener("submit",e=>{
  e.preventDefault();const fd=new FormData(f);let lines=[];
  for(const [k,v] of fd.entries()){if(v instanceof File)continue;if(String(v).trim())lines.push(`${k}: ${v}`)}
  const head=f.dataset.title||"Contato pelo site";const body=head+"\n\n"+lines.join("\n");
  if(f.dataset.mail)location.href="mailto:"+f.dataset.mail+"?subject="+encodeURIComponent(head)+"&body="+encodeURIComponent(body);
  else window.open(wa(body),"_blank","noopener");
  toast("Tudo certo! Finalize o envio na janela aberta.");f.reset();
}));

document.addEventListener("DOMContentLoaded",()=>MB.reveal());
if(document.readyState!=="loading")setTimeout(MB.reveal,0);
})();
