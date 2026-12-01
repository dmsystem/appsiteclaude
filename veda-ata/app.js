(() => {
  const CFG = window.VEDA_CONFIG;
  const CATS = window.VEDA_CATEGORIAS;
  const PRODUCTS = window.VEDA_PRODUTOS;
  const $ = (s, r = document) => r.querySelector(s);
  const STORE = "vedaata.orcamento.v1";

  // ---------- Ilustrações SVG por categoria ----------
  const rubber = `<defs><radialGradient id="r" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#4a5666"/><stop offset=".55" stop-color="#1a222d"/><stop offset="1" stop-color="#06090e"/></radialGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef1f4"/><stop offset=".5" stop-color="#a9b3be"/><stop offset="1" stop-color="#6d7783"/></linearGradient><linearGradient id="o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ec5a5e"/><stop offset="1" stop-color="#a91c21"/></linearGradient></defs>`;
  const ART = {
    oring: `<svg viewBox="0 0 120 120">${rubber}<circle cx="60" cy="60" r="38" fill="none" stroke="url(#r)" stroke-width="14"/></svg>`,
    retentor: `<svg viewBox="0 0 120 120">${rubber}<circle cx="60" cy="60" r="42" fill="none" stroke="url(#m)" stroke-width="8"/><circle cx="60" cy="60" r="31" fill="none" stroke="url(#r)" stroke-width="14"/><circle cx="60" cy="60" r="24" fill="none" stroke="#c9a24a" stroke-width="2" stroke-dasharray="1.5 1.5"/></svg>`,
    haste: `<svg viewBox="0 0 120 120">${rubber}<circle cx="60" cy="60" r="40" fill="none" stroke="url(#o)" stroke-width="12"/><circle cx="60" cy="60" r="30" fill="none" stroke="#7d1418" stroke-width="3"/></svg>`,
    pistao: `<svg viewBox="0 0 120 120">${rubber}<circle cx="60" cy="60" r="42" fill="none" stroke="#e9e3d2" stroke-width="6"/><circle cx="60" cy="60" r="34" fill="none" stroke="url(#r)" stroke-width="10"/><circle cx="60" cy="60" r="26" fill="none" stroke="#e9e3d2" stroke-width="6"/></svg>`,
    raspador: `<svg viewBox="0 0 120 120">${rubber}<circle cx="60" cy="60" r="40" fill="none" stroke="#1f6fb8" stroke-width="12"/><circle cx="60" cy="60" r="30" fill="none" stroke="#164f86" stroke-width="4"/></svg>`,
    guia: `<svg viewBox="0 0 120 120">${rubber}<path d="M24 60a36 36 0 1 1 10 25" fill="none" stroke="#8a5a2b" stroke-width="12" stroke-linecap="butt"/><path d="M24 60a36 36 0 1 1 10 25" fill="none" stroke="#b07a42" stroke-width="2" stroke-dasharray="3 4"/></svg>`,
    gaxeta: `<svg viewBox="0 0 120 120">${rubber}<g fill="none" stroke-width="7" stroke-linejoin="round"><path d="M22 40 60 58 98 40" stroke="url(#r)"/><path d="M22 56 60 74 98 56" stroke="#2b3440"/><path d="M22 72 60 90 98 72" stroke="url(#r)"/></g></svg>`,
    kit: `<svg viewBox="0 0 120 120">${rubber}<rect x="18" y="30" width="84" height="62" rx="8" fill="#f6f8fa" stroke="#c9d1da" stroke-width="2"/><circle cx="42" cy="61" r="14" fill="none" stroke="url(#r)" stroke-width="6"/><circle cx="76" cy="52" r="10" fill="none" stroke="url(#o)" stroke-width="5"/><circle cx="78" cy="76" r="7" fill="none" stroke="#1f6fb8" stroke-width="4"/></svg>`
  };
  // Cada SVG precisa de ids únicos para os gradientes
  let uid = 0;
  const art = (cat) => { const n = ++uid; return (ART[cat] || ART.oring).replace(/id="(r|m|o)"/g, `id="$1${n}"`).replace(/url\(#(r|m|o)\)/g, `url(#$1${n})`); };
  // Foto do item por cima da ilustração; se a foto não carregar, a ilustração aparece.
  const IMGS = window.VEDA_IMAGENS || {};
  const imgUrl = (p) => { const f = p.imagem || IMGS[p.categoria]; return f ? (CFG.imagensBase || "") + f : ""; };
  const media = (p) => { const u = imgUrl(p); return art(p.categoria) + (u ? `<img src="${esc(u)}" alt="${esc(p.nome)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.classList.add('is-loaded')" onerror="this.remove()">` : ""); };
  const catName = (id) => (CATS.find((c) => c.id === id) || {}).nome || "";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  // ---------- WhatsApp ----------
  const waLink = (text) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-wa]");
    if (!a) return;
    e.preventDefault();
    window.open(waLink(a.dataset.wa), "_blank", "noopener");
  });

  // ---------- Contato ----------
  $("#contactList").innerHTML = [
    ["WhatsApp", `<a href="${waLink("Olá!")}" target="_blank" rel="noopener">${esc(CFG.telefone)}</a>`],
    ["E-mail", `<a href="mailto:${esc(CFG.email)}">${esc(CFG.email)}</a>`],
    ["Endereço", esc(CFG.endereco)],
    ["Horário", esc(CFG.horario)]
  ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
  $("#fbLink").href = CFG.facebook;
  $("#year").textContent = new Date().getFullYear();

  // ---------- Catálogo ----------
  let activeCat = "todos";
  let query = "";
  const chips = $("#chips");
  chips.innerHTML = [{ id: "todos", nome: "Todos" }, ...CATS]
    .map((c) => `<button class="chip" role="tab" data-cat="${c.id}" aria-selected="${c.id === activeCat}">${esc(c.nome)}</button>`).join("");
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    activeCat = b.dataset.cat;
    chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-selected", c === b));
    render();
  });
  let t;
  $("#search").addEventListener("input", (e) => { clearTimeout(t); t = setTimeout(() => { query = norm(e.target.value.trim()); render(); }, 120); });

  function render() {
    const list = PRODUCTS.filter((p) => {
      if (activeCat !== "todos" && p.categoria !== activeCat) return false;
      if (!query) return true;
      const hay = norm([p.nome, p.material, p.descricao, catName(p.categoria), ...(p.medidas || [])].join(" "));
      return query.split(/\s+/).every((w) => hay.includes(w));
    }).sort((a, b) => (activeCat === "todos" && !query ? (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0) : 0));

    $("#grid").innerHTML = list.map((p, i) => `
      <button class="card" data-id="${p.id}" style="--i:${Math.min(i, 12)}">
        <div class="card__art">${media(p)}${p.destaque ? '<span class="card__tag">Mais pedido</span>' : ""}</div>
        <div class="card__body">
          <h3>${esc(p.nome)}</h3>
          <div class="card__mat">${esc(p.material)}</div>
          <p class="card__desc">${esc(p.descricao)}</p>
          <div class="card__cta"><span>Adicionar ao orçamento</span><span class="card__plus" aria-hidden="true">+</span></div>
        </div>
      </button>`).join("");
    $("#empty").hidden = list.length > 0;
  }
  $("#grid").addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) openProduct(c.dataset.id); });

  // ---------- Modal de produto ----------
  const modal = $("#productModal");
  let current = null;
  function openProduct(id) {
    current = PRODUCTS.find((p) => p.id === id);
    if (!current) return;
    $("#pmArt").innerHTML = media(current);
    $("#pmCat").textContent = catName(current.categoria);
    $("#pmTitle").textContent = current.nome;
    $("#pmMat").textContent = current.material;
    $("#pmDesc").textContent = current.descricao;
    $("#pmSize").innerHTML = (current.medidas || ["Padrão"]).map((m) => `<option>${esc(m)}</option>`).join("");
    $("#pmNote").value = "";
    $("#pmQty").value = 1;
    modal.showModal();
  }
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  $("#productForm").addEventListener("click", (e) => {
    const b = e.target.closest("[data-step]");
    if (!b) return;
    const q = $("#pmQty");
    q.value = Math.max(1, (parseInt(q.value, 10) || 1) + Number(b.dataset.step));
  });
  $("#productForm").addEventListener("submit", (e) => {
    if (e.submitter && e.submitter.value === "cancel") return;
    addToCart({
      id: current.id,
      medida: $("#pmSize").value,
      obs: $("#pmNote").value.trim(),
      qtd: Math.max(1, parseInt($("#pmQty").value, 10) || 1)
    });
    toast(`${current.nome} adicionado`);
  });

  // ---------- Orçamento ----------
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(STORE)) || []; } catch { cart = []; }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(cart)); } catch {} };
  const key = (l) => `${l.id}|${l.medida}|${l.obs}`;

  function addToCart(line) {
    const found = cart.find((l) => key(l) === key(line));
    if (found) found.qtd += line.qtd; else cart.push(line);
    save(); renderCart(true);
  }

  function renderCart(bump) {
    const count = cart.reduce((n, l) => n + l.qtd, 0);
    const badge = $("#cartCount");
    badge.textContent = count;
    badge.dataset.empty = count === 0;
    if (bump) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }

    const box = $("#cartItems");
    if (!cart.length) {
      box.innerHTML = `<div class="cart-empty"><p>Sua lista está vazia.</p><p class="tiny">Escolha os produtos no catálogo e eles aparecem aqui.</p></div>`;
      $("#checkout").hidden = true;
      return;
    }
    $("#checkout").hidden = false;
    box.innerHTML = cart.map((l, i) => {
      const p = PRODUCTS.find((x) => x.id === l.id) || { nome: l.id, categoria: "oring" };
      return `<div class="line" data-i="${i}">
        <div class="line__art">${p.id ? media(p) : art("oring")}</div>
        <div><div class="line__name">${esc(p.nome)}</div><div class="line__meta">${esc(l.medida)}${l.obs ? " · " + esc(l.obs) : ""}</div></div>
        <div class="line__side">
          <div class="qty qty--sm"><button type="button" data-d="-1" aria-label="Diminuir">−</button><input value="${l.qtd}" inputmode="numeric" aria-label="Quantidade"><button type="button" data-d="1" aria-label="Aumentar">+</button></div>
          <button class="line__remove" type="button" data-remove>Remover</button>
        </div>
      </div>`;
    }).join("");
  }

  $("#cartItems").addEventListener("click", (e) => {
    const line = e.target.closest(".line");
    if (!line) return;
    const i = Number(line.dataset.i);
    if (e.target.closest("[data-remove]")) { cart.splice(i, 1); save(); renderCart(); return; }
    const d = e.target.closest("[data-d]");
    if (d) {
      cart[i].qtd += Number(d.dataset.d);
      if (cart[i].qtd < 1) cart.splice(i, 1);
      save(); renderCart();
    }
  });
  $("#cartItems").addEventListener("change", (e) => {
    const line = e.target.closest(".line");
    if (!line || e.target.tagName !== "INPUT") return;
    const v = parseInt(e.target.value, 10);
    const i = Number(line.dataset.i);
    if (!v || v < 1) cart.splice(i, 1); else cart[i].qtd = v;
    save(); renderCart();
  });

  const drawer = $("#drawer");
  let lastFocus;
  const openDrawer = () => { lastFocus = document.activeElement; drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); setTimeout(() => $(".drawer__head .icon-btn").focus(), 50); };
  const closeDrawer = () => { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); lastFocus && lastFocus.focus(); };
  $("#openCart").addEventListener("click", openDrawer);
  drawer.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeDrawer(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer(); });

  $("#checkout").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const linhas = cart.map((l, i) => {
      const p = PRODUCTS.find((x) => x.id === l.id) || { nome: l.id };
      return `${i + 1}. ${l.qtd}x ${p.nome} (${l.medida})${l.obs ? " - " + l.obs : ""}`;
    });
    const msg = [
      `Olá, ${CFG.empresa}! Gostaria de um orçamento:`,
      "",
      ...linhas,
      "",
      `Nome: ${f.get("nome")}`,
      f.get("cidade") ? `Cidade: ${f.get("cidade")}` : null,
      `Recebimento: ${f.get("entrega")}`
    ].filter((x) => x !== null).join("\n");
    window.open(waLink(msg), "_blank", "noopener");
    toast("Abrindo o WhatsApp…");
  });

  // ---------- Toast ----------
  function toast(text) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = text;
    $("#toaster").appendChild(el);
    setTimeout(() => { el.classList.add("is-leaving"); setTimeout(() => el.remove(), 400); }, 2200);
  }

  render();
  renderCart();
})();
