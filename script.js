/* Fotos dos produtos (arquivos da pasta img/) */
const FOTOS = {
  "oleo": "img/oleo.webp",
  "kit-finalizacao": "img/kit-finalizacao.webp",
  "mousse": "img/mousse.webp",
  "splash": "img/splash.webp",
  "piranha": "img/piranha.webp",
  "touca": "img/touca.webp",
  "kit-cabelo": "img/kit-cabelo.webp",
  "kit-oleosa": "img/kit-oleosa.webp",
  "kit-seca": "img/kit-seca.webp",
  "kit-oleosa-esponjas": "img/kit-oleosa-esponjas.webp",
  "esponjas": "img/esponjas.webp"
};

/* =====================================================================
   CONFIGURAÇÃO — edite só esta parte para personalizar o site
   ===================================================================== */
const LOJA = {
  nome: "BeautyHair by JM",              // nome do empreendimento
  instagram: "",                         // @ do perfil, sem o arroba (ex.: "beautyhairbyjm")
  faixa: "Envio para todo o Brasil · Atendimento pelo Instagram"
};

/* Cada produto usa uma foto (img: FOTOS.nome).
   etiqueta: opcional (ex.: "Novo", "Mais vendido")
   ⚠️ PREÇOS DE EXEMPLO — troque pelos seus valores reais. */
const PRODUTOS = [
  { id: 1,  nome: "Óleo Trata Brilho Fortalecedor", cat: "Cabelo",     preco: 29.90,  vol: "Salon Line · 60 ml",  img: FOTOS.oleo,    etiqueta: "Destaque", desc: "Mix de aminoácidos: hidrata, dá brilho imediato e ajuda a evitar a quebra diária." },
  { id: 2,  nome: "Mousse Definição Cachos",        cat: "Cabelo",     preco: 34.90,  vol: "Salon Line · 240 ml", img: FOTOS.mousse,  desc: "Cachos estruturados com efeito durinho, mais volume e ação anti-encolhimento." },
  { id: 3,  nome: "Body Splash Xerosa Paradoxo",    cat: "Perfumaria", preco: 39.90,  vol: "Salon Line · 175 ml", img: FOTOS.splash,  desc: "Fragrância oriental floral para perfumar o corpo o dia todo." },
  { id: 4,  nome: "Piranha Borboleta",              cat: "Acessórios", preco: 19.90,  vol: "Dourada ou prateada", img: FOTOS.piranha, etiqueta: "Novo", desc: "Piranha de metal vazada em formato de borboleta. Informe a cor no Direct." },
  { id: 5,  nome: "Touca de Cetim",                 cat: "Acessórios", preco: 24.90,  vol: "Preta, roxa, rosa ou vermelha", img: FOTOS.touca, desc: "Protege os fios durante a noite e ajuda a manter a finalização. Informe a cor no Direct." },
  { id: 6,  nome: "Kit Cuidado Completo",           cat: "Kits",       preco: 149.90, vol: "6 itens", img: FOTOS["kit-cabelo"], etiqueta: "Economize", desc: "Escova raquete, touca de cetim, piranha borboleta, body splash Lady Rouge, óleo e mousse." },
  { id: 11, nome: "Kit Finalização",              cat: "Kits",       preco: 94.90,  vol: "Salon Line · 3 itens", img: FOTOS["kit-finalizacao"], etiqueta: "Kit", desc: "Mousse Definição Cachos, Óleo Trata Brilho Fortalecedor e Body Splash Xerosa Paradoxo." },
  { id: 7,  nome: "Kit Skincare Pele Oleosa",       cat: "Skincare",   preco: 119.90, vol: "DermaChem · 3 itens", img: FOTOS["kit-oleosa"], desc: "Espuma de limpeza com vitamina C, gel esfoliante com ácido salicílico e protetor solar FPS 85." },
  { id: 8,  nome: "Kit Skincare Pele Normal a Seca", cat: "Skincare",  preco: 119.90, vol: "DermaChem · 3 itens", img: FOTOS["kit-seca"], desc: "Espuma de limpeza com aloe vera, gel esfoliante com pedras vulcânicas e protetor solar FPS 85." },
  { id: 9,  nome: "Kit Skincare + Esponjas",        cat: "Kits",       preco: 139.90, vol: "DermaChem · 4 itens", img: FOTOS["kit-oleosa-esponjas"], desc: "O kit pele oleosa completo acompanhado do kit de esponjas de maquiagem." },
  { id: 10, nome: "Kit Esponjas de Maquiagem",      cat: "Maquiagem",  preco: 24.90,  vol: "Kit com puff", img: FOTOS.esponjas, desc: "Esponjas em vários formatos e puff para base, corretivo e pó." }
];
/* ===================================================================== */

const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const $ = s => document.querySelector(s);

function clarear(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map(x => Math.round(x + (255 - x) * f));
  return "rgb(" + c.join(",") + ")";
}

function arte(tipo, cor) {
  const rot = clarear(cor, .82), esc = "#b88a2e";
  const formas = {
    frasco: `<rect x="38" y="6" width="24" height="20" rx="3" fill="${esc}"/><rect x="24" y="24" width="52" height="124" rx="12" fill="${cor}"/><rect x="24" y="66" width="52" height="46" fill="${rot}"/>`,
    pote:   `<rect x="12" y="62" width="76" height="18" rx="5" fill="${esc}"/><rect x="16" y="78" width="68" height="70" rx="10" fill="${cor}"/><rect x="16" y="96" width="68" height="32" fill="${rot}"/>`,
    gotas:  `<rect x="43" y="4" width="14" height="26" rx="7" fill="${esc}"/><rect x="38" y="28" width="24" height="16" rx="3" fill="${esc}"/><path d="M30 60 Q30 44 46 44 H54 Q70 44 70 60 V136 Q70 148 58 148 H42 Q30 148 30 136Z" fill="${cor}"/><rect x="30" y="84" width="40" height="34" fill="${rot}"/>`,
    perfume: `<rect x="39" y="10" width="22" height="30" rx="3" fill="${esc}"/><rect x="45" y="38" width="10" height="8" fill="${esc}"/><rect x="24" y="46" width="52" height="102" rx="8" fill="${cor}"/><rect x="34" y="78" width="32" height="40" rx="2" fill="${rot}"/>`,
    spray:  `<rect x="44" y="6" width="26" height="10" rx="3" fill="${esc}"/><rect x="42" y="14" width="16" height="24" rx="3" fill="${esc}"/><rect x="28" y="36" width="44" height="112" rx="10" fill="${cor}"/><rect x="28" y="74" width="44" height="42" fill="${rot}"/>`
  };
  if (tipo === "kit") {
    return `<svg viewBox="0 0 150 154" aria-hidden="true"><g transform="translate(-6 0)">${formas.frasco}</g><g transform="translate(50 0)">${formas.pote.replaceAll(cor, "#c9a77c")}</g><g transform="translate(-10 0) translate(104 30) scale(.8)">${formas.gotas.replaceAll(cor, "#d1a24a")}</g></svg>`;
  }
  return `<svg viewBox="0 0 100 154" aria-hidden="true">${formas[tipo] || formas.frasco}</svg>`;
}

/* ---------- Identidade ---------- */
document.title = LOJA.nome + " — Cuidados Capilares";
$("#faixa").textContent = LOJA.faixa;
$("#ano").textContent = new Date().getFullYear();
const usuario = LOJA.instagram.replace(/^@/, "").trim();
const linkPerfil = "https://instagram.com/" + usuario;
const linkDirect = usuario ? "https://ig.me/m/" + usuario : linkPerfil;
$("#linkInsta").href = linkPerfil;
document.querySelectorAll("[data-marca]").forEach(el => {
  const p = LOJA.nome.trim().split(" ");
  el.textContent = "";
  if (p.length > 1) {
    el.append(p.slice(0, -1).join(" ") + " ");
    const s = document.createElement("span"); s.textContent = p.at(-1); el.append(s);
  } else el.textContent = LOJA.nome;
});
document.querySelectorAll("[data-marca-texto]").forEach(el => el.textContent = LOJA.nome);
document.querySelectorAll("[data-direct]").forEach(a => {
  a.href = linkDirect; a.target = "_blank"; a.rel = "noopener";
});
function copiar(txt) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt).catch(() => copiarAntigo(txt));
  copiarAntigo(txt); return Promise.resolve();
}
function copiarAntigo(txt) {
  const t = document.createElement("textarea");
  t.value = txt; t.style.position = "fixed"; t.style.opacity = "0";
  document.body.append(t); t.select();
  try { document.execCommand("copy"); } catch (e) {}
  t.remove();
}


/* ---------- Produtos ---------- */
let filtroAtual = "Todos";
const categorias = ["Todos", ...new Set(PRODUTOS.map(p => p.cat))];

function desenharFiltros() {
  $("#filtros").innerHTML = categorias.map(c =>
    `<button class="filtro" data-cat="${c}" aria-pressed="${c === filtroAtual}">${c}</button>`).join("");
}
function desenharProdutos() {
  const lista = PRODUTOS.filter(p => filtroAtual === "Todos" || p.cat === filtroAtual);
  $("#gradeProdutos").innerHTML = lista.map(p => `
    <article class="card">
      <div class="card-arte${p.img ? " foto" : ""}" ${p.img ? "" : `style="background:${clarear(p.cor, .78)}"`}>
        ${p.etiqueta ? `<span class="etiqueta">${p.etiqueta}</span>` : ""}
        ${p.img ? `<img src="${p.img}" alt="${p.nome}" loading="lazy" width="640" height="800">` : arte(p.tipo, p.cor)}
      </div>
      <div class="card-corpo">
        <span class="card-cat">${p.cat}</span>
        <h3>${p.nome}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-rodape">
          <div class="preco">${brl(p.preco)}<small>${p.vol}</small></div>
          <button class="btn-add" data-add="${p.id}" aria-label="Adicionar ${p.nome} à sacola">Adicionar</button>
        </div>
      </div>
    </article>`).join("");
}
$("#filtros").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  filtroAtual = b.dataset.cat; desenharFiltros(); desenharProdutos();
});
$("#gradeProdutos").addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  mudarQtd(+b.dataset.add, 1);
  avisar("Adicionado à sacola");
});

/* ---------- Sacola ---------- */
let sacola = {};
try { sacola = JSON.parse(localStorage.getItem("sacola-v3")) || {}; } catch (e) {}
const salvar = () => { try { localStorage.setItem("sacola-v3", JSON.stringify(sacola)); } catch (e) {} };

function mudarQtd(id, delta) {
  sacola[id] = (sacola[id] || 0) + delta;
  if (sacola[id] <= 0) delete sacola[id];
  salvar(); desenharSacola();
}
function itensSacola() {
  return Object.entries(sacola)
    .map(([id, q]) => ({ p: PRODUTOS.find(x => x.id === +id), q }))
    .filter(i => i.p);
}
function desenharSacola() {
  const itens = itensSacola();
  const total = itens.reduce((s, i) => s + i.p.preco * i.q, 0);
  $("#contador").textContent = itens.reduce((s, i) => s + i.q, 0);
  $("#total").textContent = brl(total);
  $("#finalizar").disabled = !itens.length;
  $("#sacolaItens").innerHTML = itens.length ? itens.map(({ p, q }) => `
    <div class="item">
      <div class="item-arte" ${p.img ? "" : `style="background:${clarear(p.cor, .78)}"`}>${p.img ? `<img src="${p.img}" alt="">` : arte(p.tipo, p.cor)}</div>
      <div>
        <div class="item-nome">${p.nome}</div>
        <div class="item-preco">${brl(p.preco)} · ${p.vol}</div>
        <div class="qtd">
          <button data-qtd="${p.id}" data-d="-1" aria-label="Diminuir quantidade">−</button>
          <span>${q}</span>
          <button data-qtd="${p.id}" data-d="1" aria-label="Aumentar quantidade">+</button>
        </div>
      </div>
      <div class="item-total">${brl(p.preco * q)}</div>
    </div>`).join("")
    : `<p class="vazio">Sua sacola está vazia.<br>Que tal começar pelo óleo de brilho?</p>`;
}
$("#sacolaItens").addEventListener("click", e => {
  const b = e.target.closest("[data-qtd]"); if (!b) return;
  mudarQtd(+b.dataset.qtd, +b.dataset.d);
});
function alternarSacola(abrir) {
  $("#sacola").classList.toggle("aberto", abrir);
  $("#fundo").classList.toggle("aberto", abrir);
  document.body.style.overflow = abrir ? "hidden" : "";
  if (abrir) $("#fecharSacola").focus();
}
$("#abrirSacola").addEventListener("click", () => alternarSacola(true));
$("#fecharSacola").addEventListener("click", () => alternarSacola(false));
$("#fundo").addEventListener("click", () => alternarSacola(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") alternarSacola(false); });

$("#finalizar").addEventListener("click", () => {
  const itens = itensSacola(); if (!itens.length) return;
  const total = itens.reduce((s, i) => s + i.p.preco * i.q, 0);
  const msg = "Olá! Gostaria de fazer um pedido:\n\n" +
    itens.map(({ p, q }) => `• ${q}x ${p.nome} (${p.vol}) — ${brl(p.preco * q)}`).join("\n") +
    `\n\nTotal: ${brl(total)}`;
  copiar(msg);
  avisar("Pedido copiado! Cole no Direct e envie.");
  window.open(linkDirect, "_blank", "noopener");
});

let tAviso;
function avisar(txt) {
  const a = $("#aviso"); a.textContent = txt; a.classList.add("visivel");
  clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove("visivel"), 1800);
}

desenharFiltros(); desenharProdutos(); desenharSacola();
