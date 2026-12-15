/* Cabeçalho, rodapé, botão de WhatsApp, galeria e cronograma.
   Os textos fixos de contato ficam em config.js. */
(function () {
  const S = window.SITE;
  /* ---------- rastreio: de onde a pessoa veio ---------- */
  const origem = (function () {
    const O = S.origens || {}, K = "origem-visita", DIAS = 30;
    const nome = (k) => O[k] || (k.endsWith("_anuncio") && O[k.replace("_anuncio", "")] ? "anúncio do " + O[k.replace("_anuncio", "")] : k.replace(/_/g, " "));
    let achou = null;
    try {
      const q = new URLSearchParams(location.search), ua = navigator.userAgent, ref = document.referrer;
      const p = (q.get("origem") || q.get("utm_source") || "").toLowerCase().trim();
      const anuncio = /cpc|paid|ads|anuncio/i.test(q.get("utm_medium") || "");
      if (p) achou = nome(anuncio && O[p + "_anuncio"] ? p + "_anuncio" : p);
      else if (q.has("gclid")) achou = O.google_anuncio;
      else if (/Instagram/i.test(ua) || q.has("igshid") || q.has("igsh")) achou = O.instagram;
      else if (/FBAN|FBAV|FB_IAB/i.test(ua) || q.has("fbclid")) achou = O.facebook;
      else if (ref && !ref.includes(location.host)) {
        const h = new URL(ref).hostname;
        achou = /instagram\./.test(h) ? O.instagram : /facebook\.|fb\.me/.test(h) ? O.facebook : /google\./.test(h) ? O.google
          : /youtube\.|youtu\.be/.test(h) ? O.youtube : /tiktok\./.test(h) ? O.tiktok : /whatsapp\.|wa\.me/.test(h) ? O.whatsapp : null;
      }
      if (achou) localStorage.setItem(K, JSON.stringify({ o: achou, t: Date.now() }));
      else {
        const g = JSON.parse(localStorage.getItem(K) || "null"); // lembra a origem por 30 dias (vale também no app)
        if (g && Date.now() - g.t < DIAS * 864e5) achou = g.o;
      }
    } catch (e) {}
    return achou;
  })();
  window.ORIGEM = origem;

  // mensagem do WhatsApp: com a origem quando sabemos de onde a pessoa veio
  const comOrigem = (msg) => {
    if (!origem) return msg || S.whatsappMensagem;
    if (!msg) return S.whatsappMensagemOrigem.replace("{origem}", origem);
    return msg.replace(/^Olá!\s*/, `Olá! Vim pelo ${origem}. `);
  };
  const zapLink = (msg, semOrigem) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(semOrigem ? (msg || S.whatsappMensagem) : comOrigem(msg))}`;
  window.zapLink = zapLink;

  const I = {
    zap: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zM20.5 3.5C18.2 1.2 15.2 0 12 0 5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.4z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r=".6" fill="currentColor"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>',
    fotos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m15 5-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5 2.5 2.5 0 0 0 6.5 24H20"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17.5 14.6c2.2.3 3.6 2 4 4.4"/></svg>'
  };
  window.ICONS = I;

  /* ---------- cabeçalho ---------- */
  const pag = document.body.dataset.pagina;
  const links = [["index.html", "Início", "inicio"], ["trabalhos.html", "Trabalhos", "trabalhos"], ["cronograma.html", "Cronograma 2027", "cronograma"], ["contribuir.html", "Contribuir", "contribuir"]];
  const header = document.createElement("header");
  header.className = "topo";
  header.innerHTML = `<div class="wrap">
    <a class="marca marca-gmh" href="index.html"><img src="assets/img/brasao-gmh.png" alt="Brasão do GMH, Grupo Missionário de Homens da Igreja Quadrangular"><span class="marca-txt"><span>GMH Remanescentes</span><small>Grupo Missionário de Homens</small></span></a>
    <button class="burger" aria-label="Abrir menu">${I.menu}</button>
    <nav class="menu">
      ${links.map(([h, t, k]) => `<a href="${h}" class="${pag === k ? "ativo" : ""}">${t}</a>`).join("")}
      <a class="ig" href="${S.instagram}" target="_blank" rel="noopener">${I.ig} Instagram</a>
      <a class="btn btn-primary" href="${zapLink()}" target="_blank" rel="noopener">${I.zap} WhatsApp</a>
    </nav></div>`;
  document.body.prepend(header);
  const menu = header.querySelector(".menu");
  header.querySelector(".burger").onclick = () => menu.classList.toggle("aberto");
  const solid = () => header.classList.toggle("solido", scrollY > 40 || menu.classList.contains("aberto"));
  addEventListener("scroll", solid); solid();
  header.querySelector(".burger").addEventListener("click", solid);

  /* ---------- rodapé ---------- */
  const footer = document.createElement("footer");
  footer.className = "rodape";
  footer.innerHTML = `<div class="wrap">
    <div class="cols">
      <div>
        <a class="marca" href="index.html"><img src="assets/img/logo.png" alt=""><span>Remanescentes</span></a>
        <p style="margin-top:16px;max-width:380px">Ministério de Homens da ${S.igreja}. Homens que permanecem em Cristo e saem para servir.</p>
        <div class="soc">
          <a href="${S.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
          <a href="${zapLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.zap}</a>
          <a href="${S.mapa}" target="_blank" rel="noopener" aria-label="Como chegar">${I.pin}</a>
        </div>
      </div>
      <div><h4>Navegar</h4><ul>
        ${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}
        <li><a href="${S.instagram}" target="_blank" rel="noopener">Instagram ${S.instagramArroba}</a></li>
      </ul></div>
      <div><h4>Encontro mensal</h4><ul>
        <li>${S.reuniao}</li>
        <li><a href="${S.mapa}" target="_blank" rel="noopener">${S.igreja}</a></li>
        <li><a href="${zapLink()}" target="_blank" rel="noopener">Falar no WhatsApp</a></li>
      </ul></div>
    </div>
    <div class="base"><span>© ${new Date().getFullYear()} Remanescentes · Ministério de Homens IEQ Água Branca</span>
      <span class="vers">“Sobrevive um remanescente segundo a eleição da graça.” Rm 11:5</span></div>
  </div>`;
  document.body.append(footer);

  /* ---------- WhatsApp flutuante ---------- */
  const zap = document.createElement("a");
  zap.className = "zap"; zap.href = zapLink(); zap.target = "_blank"; zap.rel = "noopener";
  zap.setAttribute("aria-label", "Falar no WhatsApp"); zap.innerHTML = I.zap;
  document.body.append(zap);

  /* links de WhatsApp/Instagram dentro das páginas */
  document.querySelectorAll("[data-zap]").forEach((a) => { a.href = zapLink(a.dataset.zap || undefined, a.hasAttribute("data-sem-origem")); a.target = "_blank"; a.rel = "noopener"; a.insertAdjacentHTML("afterbegin", I.zap); });
  document.querySelectorAll("[data-ig]").forEach((a) => { a.href = S.instagram; a.target = "_blank"; a.rel = "noopener"; a.insertAdjacentHTML("afterbegin", I.ig); });
  document.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = I[el.dataset.icon] || ""; });

  /* ---------- animação ao rolar ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".rev").forEach((el) => io.observe(el));
})();

/* =========================================================
   ATIVIDADES 2026 (fotos reais da retrospectiva)
   ========================================================= */
window.ATIVIDADES = [
  { id: "evang-ruas", nome: "Evangelismo nas Ruas", tipo: "evangelismo", tag: "Evangelismo", linha: "Alimento, louvor e a Palavra para quem está na rua", capa: "7_evang_01.jpg",
    fotos: ["7_evang_01", "v:7_evang_v1", "v:7_evang_v2"] },
  { id: "blitz", nome: "Blitz de Oração", tipo: "evangelismo", tag: "Evangelismo", linha: "Nas ruas, levando esperança", capa: "6_blitz_02.jpg",
    fotos: ["6_blitz_01", "6_blitz_03", "6_blitz_07", "6_blitz_02", "6_blitz_04", "6_blitz_08", "6_blitz_05", "6_blitz_09", "6_blitz_06"] },
  { id: "acamp", nome: "Acampamento 2026", tipo: "encontros", tag: "Encontro", linha: "Batismo, lava-pés e comunhão", capa: "5_acamp_09.jpg",
    fotos: ["5_acamp_08", "5_acamp_01", "5_acamp_10", "5_acamp_02", "5_acamp_07", "5_acamp_09", "5_acamp_03", "5_acamp_04", "5_acamp_11", "5_acamp_05", "5_acamp_06", "5_acamp_12", "5_acamp_13"] },
  { id: "trilha", nome: "Trilha Serra do Cipó", tipo: "encontros", tag: "Encontro", linha: "Passos de fé na montanha", capa: "4_trilha_05.jpg",
    fotos: ["4_trilha_00", "4_trilha_06", "4_trilha_02", "4_trilha_05", "4_trilha_01", "4_trilha_07", "4_trilha_03", "4_trilha_04"] },
  { id: "culto", nome: "Culto de Homens", tipo: "cultos", tag: "Culto", linha: "Teatro, adoração e entrega", capa: "3_culto_06.jpg",
    fotos: ["3_culto_01", "3_culto_08", "3_culto_04", "3_culto_05", "3_culto_07", "3_culto_06", "3_culto_09", "3_culto_02", "3_culto_03"] },
  { id: "conf", nome: "Conferência de Homens", tipo: "cultos", tag: "Conferência", linha: "Palavra, oração e comunhão", capa: "2_conf_05.jpg",
    fotos: ["2_conf_09", "2_conf_01", "2_conf_02", "2_conf_03", "2_conf_10", "2_conf_04", "2_conf_12", "2_conf_05", "2_conf_11", "2_conf_06", "2_conf_07", "2_conf_08"] },
  { id: "culto-marco", nome: "Culto de Homens", tipo: "cultos", tag: "Culto · 14 de março", linha: "Onde 2026 começou", capa: "1_culto1403_08.jpg",
    fotos: ["1_culto1403_04", "1_culto1403_01", "1_culto1403_09", "1_culto1403_05", "1_culto1403_08", "1_culto1403_02", "1_culto1403_07", "1_culto1403_03", "1_culto1403_06"] },
  { id: "outros", nome: "Outros Trabalhos", tipo: "outros", tag: "Ação e comunhão", linha: "Futebol, lanches, batismo e muita comunhão", capa: "8_outros_01.jpg",
    fotos: ["8_outros_01", "8_outros_02", "8_outros_03", "8_outros_04", "8_outros_05", "8_outros_06", "8_outros_07", "8_outros_08", "8_outros_09", "8_outros_10", "8_outros_11", "8_outros_12", "8_outros_13", "8_outros_14", "8_outros_15", "8_outros_16", "8_outros_17", "8_outros_18", "8_outros_19", "8_outros_20", "8_outros_21", "8_outros_22", "8_outros_23"] }
];

/* itens que começam com "v:" são vídeos (NOME.mp4 + capa NOME.jpg + thumb_NOME.jpg) */
const nomeArq = (f) => f.replace(/^v:/, "");
function contagem(lista) {
  const v = lista.filter((f) => f.startsWith("v:")).length, f = lista.length - v;
  const p = [];
  if (f) p.push(f + (f === 1 ? " foto" : " fotos"));
  if (v) p.push(v + (v === 1 ? " vídeo" : " vídeos"));
  return p.join(" · ");
}

window.renderAtividades = function (alvo, lista) {
  const I = window.ICONS;
  alvo.innerHTML = lista.map((a) => `
    <button class="ativ rev vis" data-id="${a.id}" aria-label="Ver fotos: ${a.nome}">
      <img src="assets/fotos/thumb_${a.capa}" alt="${a.nome}" loading="lazy">
      <span class="qtd">${I.fotos} ${contagem(a.fotos)}</span>
      <div class="info"><span class="tag">${a.tag}</span><h3>${a.nome}</h3><p>${a.linha}</p></div>
    </button>`).join("");
  alvo.querySelectorAll(".ativ").forEach((b) => (b.onclick = () => abrirGaleria(b.dataset.id)));
};

/* ---------- lightbox ---------- */
let LB, lbAtiv, lbIdx = 0;
function abrirGaleria(id, idx = 0) {
  const I = window.ICONS;
  lbAtiv = window.ATIVIDADES.find((a) => a.id === id);
  if (!LB) {
    LB = document.createElement("div");
    LB.className = "lb";
    LB.innerHTML = `<div class="lb-top"><h3></h3><button class="lb-x" aria-label="Fechar">${I.x}</button></div>
      <div class="lb-main"><button class="lb-nav prev" aria-label="Anterior">${I.prev}</button><img alt=""><video controls playsinline preload="metadata" hidden></video><button class="lb-nav next" aria-label="Próxima">${I.next}</button></div>
      <div class="lb-thumbs"></div>`;
    document.body.append(LB);
    LB.querySelector(".lb-x").onclick = fechar;
    LB.querySelector(".prev").onclick = () => mostrar(lbIdx - 1);
    LB.querySelector(".next").onclick = () => mostrar(lbIdx + 1);
    LB.querySelector(".lb-main").onclick = (e) => { if (e.target.classList.contains("lb-main")) fechar(); };
    addEventListener("keydown", (e) => {
      if (!LB.classList.contains("on")) return;
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowLeft") mostrar(lbIdx - 1);
      if (e.key === "ArrowRight") mostrar(lbIdx + 1);
    });
    let x0 = null;
    LB.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    LB.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) mostrar(lbIdx + (dx < 0 ? 1 : -1)); x0 = null; });
  }
  LB.querySelector(".lb-top h3").innerHTML = `${lbAtiv.nome}<small>${lbAtiv.linha}</small>`;
  LB.querySelector(".lb-thumbs").innerHTML = lbAtiv.fotos.map((f, i) => `<img src="assets/fotos/thumb_${nomeArq(f)}.jpg" data-i="${i}" alt="">`).join("");
  LB.querySelectorAll(".lb-thumbs img").forEach((t) => (t.onclick = () => mostrar(+t.dataset.i)));
  LB.classList.add("on");
  document.body.style.overflow = "hidden";
  mostrar(idx || Math.max(0, lbAtiv.fotos.indexOf(lbAtiv.capa.replace(".jpg", ""))));
}
function mostrar(i) {
  const n = lbAtiv.fotos.length;
  lbIdx = (i + n) % n;
  const item = lbAtiv.fotos[lbIdx], nome = nomeArq(item), img = LB.querySelector(".lb-main img"), vid = LB.querySelector(".lb-main video");
  vid.pause();
  if (item.startsWith("v:")) {
    img.hidden = true; vid.hidden = false;
    vid.poster = `assets/fotos/${nome}.jpg`; vid.src = `assets/fotos/${nome}.mp4`;
  } else {
    vid.hidden = true; vid.removeAttribute("src"); vid.load();
    img.hidden = false; img.src = `assets/fotos/${nome}.jpg`;
  }
  LB.querySelectorAll(".lb-thumbs img").forEach((t, k) => t.classList.toggle("on", k === lbIdx));
  const on = LB.querySelector(".lb-thumbs img.on");
  if (on) on.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
}
function fechar() { LB.querySelector(".lb-main video").pause(); LB.classList.remove("on"); document.body.style.overflow = ""; }
window.abrirGaleria = abrirGaleria;

/* =========================================================
   CRONOGRAMA — próximo encontro
   ========================================================= */
const MESES_ABREV = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
window.eventosOrdenados = function () {
  const C = window.CRONOGRAMA, lista = [];
  C.meses.forEach((m, mi) => m.eventos.forEach((e) => {
    const dias = e.dia.split(/[–-]/).map((d) => parseInt(d, 10));
    lista.push({ ...e, mi, mes: m.mes, inicio: new Date(C.ano, mi, dias[0]), fim: new Date(C.ano, mi, dias[dias.length - 1], 23, 59) });
  }));
  return lista.sort((a, b) => a.inicio - b.inicio);
};
window.proximoEvento = function () {
  const hoje = new Date();
  const evs = window.eventosOrdenados();
  return evs.find((e) => e.fim >= hoje) || null;
};
window.renderProximo = function (alvo) {
  const e = window.proximoEvento();
  if (!e) { alvo.style.display = "none"; return; }
  const hora = e.hora ? ` · ${e.hora.replace("H", "h")}` : "";
  alvo.innerHTML = `
    <div class="data-grande"><div class="d">${e.dia}</div><div class="m">${MESES_ABREV[e.mi]} ${window.CRONOGRAMA.ano}</div></div>
    <div><span class="eyebrow">Próximo encontro</span>
      <h3>${e.nome}</h3>
      ${e.subtitulo ? `<div class="meta">${e.subtitulo}</div>` : ""}
      ${e.tema ? `<div class="tema">“${e.tema}”${e.tema_ref ? " · " + e.tema_ref : ""}</div>` : ""}
      <div class="meta">${e.dia_semana}${hora}${e.tipo === "culto" ? " · IEQ Água Branca, Contagem" : ""}</div>
    </div>
    <a class="btn btn-primary" data-zap="Olá! Quero participar: ${e.nome} (${e.dia}/${String(e.mi + 1).padStart(2, "0")})." href="#">Quero ir</a>`;
  const a = alvo.querySelector("[data-zap]");
  a.href = window.zapLink(a.dataset.zap); a.target = "_blank"; a.rel = "noopener"; a.insertAdjacentHTML("afterbegin", window.ICONS.zap);
};

/* =========================================================
   APP (PWA): instalar no celular
   ========================================================= */
(function () {
  if ("serviceWorker" in navigator) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  const instalado = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (instalado) return;
  const CHAVE = "app-aviso-fechado";
  const fechadoEm = +localStorage.getItem(CHAVE) || 0;
  if (Date.now() - fechadoEm < 7 * 864e5) return; // fechou o aviso: só mostra de novo depois de 7 dias

  const ua = navigator.userAgent;
  const ehIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const compartilhar = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M6 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1"/></svg>';

  function aviso(html, onInstalar) {
    const el = document.createElement("div");
    el.className = "app-aviso";
    el.innerHTML = `<img src="assets/app/icon-192.png" alt=""><div class="app-txt">${html}</div>
      ${onInstalar ? '<button class="btn btn-primary app-sim">Instalar</button>' : ""}
      <button class="app-x" aria-label="Fechar">${window.ICONS ? window.ICONS.x : "×"}</button>`;
    document.body.append(el);
    requestAnimationFrame(() => el.classList.add("on"));
    const fechar = () => { el.classList.remove("on"); setTimeout(() => el.remove(), 400); };
    el.querySelector(".app-x").onclick = () => { localStorage.setItem(CHAVE, Date.now()); fechar(); };
    if (onInstalar) el.querySelector(".app-sim").onclick = () => { fechar(); onInstalar(); };
  }

  // Android / computador (Chrome, Edge, Samsung): o navegador avisa que dá para instalar
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    setTimeout(() => aviso("<b>App Remanescentes</b><span>Abra direto da tela do celular.</span>",
      () => e.prompt()), 2500);
  });

  // iPhone: não tem botão automático, então mostramos o passo a passo
  if (ehIOS) {
    setTimeout(() => aviso(`<b>Instale o app Remanescentes</b><span>Toque em ${compartilhar} <em>Compartilhar</em> e depois em <em>Adicionar à Tela de Início</em>.</span>`), 2500);
  }
})();
