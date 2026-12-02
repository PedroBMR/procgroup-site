// PROC GROUP · Supermercados — roteador por hash e interações leves.
// Sem dependências e sem chamadas a terceiros.

// Vídeos demonstrativos: preencha o caminho (ex.: "video/infra.mp4") quando o
// arquivo existir. Vazio = mostra o placeholder identificado.
const VIDEOS = {
  infra: "", nuvem: "", backup: "", checklist: "",
  visao: "", "quem-somos": "", suporte: "",
};

// Canais oficiais (mesmos de src/data/contact.ts do site).
const WA_COMERCIAL = "5546991411324";
const WA_SUPORTE = "5546991230911";

const PAGES = [
  { id: "inicio", title: "Tecnologia para supermercados" },
  { id: "solucoes", title: "Soluções" },
  { id: "infraestrutura", title: "Infraestrutura de TI" },
  { id: "nuvem", title: "Hospedagem em Nuvem do ERP" },
  { id: "backup", title: "Backup Local e em Nuvem" },
  { id: "checklist", title: "Checklist Inteligente de Abertura" },
  { id: "visao", title: "Visão Computacional e Video Analytics" },
  { id: "quem-somos", title: "Quem Somos" },
  { id: "suporte", title: "Suporte Técnico 24/7" },
];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- vídeos ---------- */
document.querySelectorAll("[data-video]").forEach((slot) => {
  const src = VIDEOS[slot.dataset.video];
  if (!src) return;
  const v = document.createElement("video");
  Object.assign(v, { src, muted: true, loop: true, playsInline: true, autoplay: !REDUCED, preload: "metadata" });
  v.setAttribute("aria-label", slot.getAttribute("aria-label") || "Vídeo demonstrativo");
  if (REDUCED) v.controls = true;
  slot.replaceWith(v);
});

/* ---------- WhatsApp ---------- */
document.querySelectorAll("[data-wa]").forEach((a) => {
  const num = a.dataset.canal === "suporte" ? WA_SUPORTE : WA_COMERCIAL;
  a.href = `https://wa.me/${num}?text=${encodeURIComponent(a.dataset.wa)}`;
  a.target = "_blank";
  a.rel = "noopener";
});

/* ---------- menu mobile ---------- */
const burger = document.querySelector(".nav-burger");
const drawer = document.querySelector(".drawer");
function setDrawer(open) {
  drawer.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawer(false); });

/* ---------- revelação e barras ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll(".bar i[data-v]").forEach((i) => (i.style.width = i.dataset.v + "%"));
    io.unobserve(en.target);
  });
}, { threshold: 0.12 });

/* ---------- checklist animado ---------- */
// Percorre os itens marcando "verificando" e depois o status final. Recomeça
// depois de uma pausa. Os dados são ilustrativos e estão rotulados na tela.
const runs = new Map();
function runDash(dash) {
  if (runs.has(dash)) return;
  const items = [...dash.querySelectorAll("li")];
  const bar = dash.querySelector(".dash-prog i");
  const count = dash.querySelector("[data-count]");
  let i = 0;
  const reset = () => {
    items.forEach((li) => { li.className = ""; li.querySelector(".st span").textContent = "Na fila"; });
    i = 0; bar.style.width = "0"; count.textContent = "0";
  };
  const step = () => {
    if (i >= items.length) { runs.set(dash, setTimeout(() => { reset(); runs.set(dash, setTimeout(step, 600)); }, 4200)); return; }
    const li = items[i];
    li.className = "run"; li.querySelector(".st span").textContent = "Verificando";
    runs.set(dash, setTimeout(() => {
      li.className = "done"; li.querySelector(".st span").textContent = li.dataset.ok;
      i += 1; bar.style.width = (i / items.length) * 100 + "%"; count.textContent = String(i);
      runs.set(dash, setTimeout(step, 260));
    }, REDUCED ? 0 : 650));
  };
  if (REDUCED) { items.forEach((li) => { li.className = "done"; li.querySelector(".st span").textContent = li.dataset.ok; }); bar.style.width = "100%"; count.textContent = String(items.length); runs.set(dash, 0); return; }
  reset(); step();
}
function stopDashes() { runs.forEach((t) => clearTimeout(t)); runs.clear(); }

/* ---------- abas da visão computacional ---------- */
document.querySelectorAll("[role=tablist]").forEach((list) => {
  const tabs = [...list.querySelectorAll("[role=tab]")];
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    document.querySelectorAll(`#${tab.getAttribute("aria-controls")} .rv`).forEach((el) => io.observe(el));
  };
  tabs.forEach((t, n) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.stopPropagation();
      const nx = tabs[(n + d + tabs.length) % tabs.length];
      nx.focus(); select(nx);
    });
  });
});

/* ---------- roteador ---------- */
const nextBar = document.getElementById("next");
function show(id) {
  const idx = Math.max(0, PAGES.findIndex((p) => p.id === id));
  const page = PAGES[idx];
  document.querySelectorAll(".page").forEach((s) => s.classList.toggle("on", s.id === page.id));
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.dataset.nav === page.id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  document.title = `${page.title} · PROC GROUP`;
  setDrawer(false);
  scrollTo({ top: 0, behavior: "instant" });

  // anterior / próximo, em ordem de apresentação
  const prev = PAGES[idx - 1], next = PAGES[idx + 1];
  nextBar.innerHTML =
    (prev ? `<a href="#/${prev.id}"><small>← Anterior</small><b>${prev.title}</b></a>` : `<span></span>`) +
    (next ? `<a href="#/${next.id}"><small>Próximo →</small><b>${next.title}</b></a>` : `<a href="#/solucoes"><small>Voltar →</small><b>Catálogo de soluções</b></a>`);

  const el = document.getElementById(page.id);
  el.querySelectorAll(".rv:not(.in)").forEach((r) => io.observe(r));
  stopDashes();
  el.querySelectorAll(".dash").forEach(runDash);
}
// "#/pagina" troca de página; "#ancora" (ex.: #contato) só rola até a seção.
const isRoute = () => !location.hash || location.hash.startsWith("#/");
addEventListener("hashchange", () => { if (isRoute()) show(location.hash.slice(2) || "inicio"); else setDrawer(false); });
show(isRoute() ? location.hash.slice(2) || "inicio" : "inicio");
if (!isRoute()) document.querySelector(location.hash)?.scrollIntoView();
// Âncoras internas rolam sem trocar o hash, para o link da página continuar compartilhável.
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]:not([href^="#/"])');
  if (!a) return;
  e.preventDefault();
  setDrawer(false);
  document.querySelector(a.getAttribute("href"))?.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
});

// Modo apresentação: setas do teclado passam de página.
addEventListener("keydown", (e) => {
  if (e.target.closest("input,textarea,[role=tab]") || e.altKey || e.ctrlKey || e.metaKey) return;
  const idx = PAGES.findIndex((p) => document.getElementById(p.id).classList.contains("on"));
  if (e.key === "ArrowRight" && PAGES[idx + 1]) location.hash = "/" + PAGES[idx + 1].id;
  if (e.key === "ArrowLeft" && PAGES[idx - 1]) location.hash = "/" + PAGES[idx - 1].id;
});
