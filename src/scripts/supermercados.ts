// Tecnologia para supermercados: interações da página de rolagem única.
// Mesmo comportamento da apresentação /supermercados/ (public/supermercados/
// app.js), sem o roteador por páginas e sem as abas.

// Vídeos demonstrativos: preencha o caminho (ex.: "/supermercados/video/infra.mp4")
// quando o arquivo existir. Vazio = mostra o placeholder identificado.
const VIDEOS: Record<string, string> = {
  infra: "", nuvem: "", backup: "", checklist: "",
  visao: "", "quem-somos": "", suporte: "",
};

// Canais oficiais, os mesmos de src/data/contact.ts.
import { WHATSAPP_NUMBER, WHATSAPP_SUPORTE } from "../data/contact";

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const raiz = document.querySelector<HTMLElement>(".sm");

if (raiz) {
  /* vídeos */
  raiz.querySelectorAll<HTMLElement>("[data-video]").forEach((slot) => {
    const src = VIDEOS[slot.dataset.video ?? ""];
    if (!src) return;
    const v = document.createElement("video");
    Object.assign(v, { src, muted: true, loop: true, playsInline: true, autoplay: !REDUCED, preload: "metadata", controls: REDUCED });
    v.setAttribute("aria-label", slot.getAttribute("aria-label") || "Vídeo demonstrativo");
    slot.replaceWith(v);
  });

  /* WhatsApp com mensagem pronta */
  raiz.querySelectorAll<HTMLAnchorElement>("[data-wa]").forEach((a) => {
    const num = a.dataset.canal === "suporte" ? WHATSAPP_SUPORTE : WHATSAPP_NUMBER;
    a.href = `https://wa.me/${num}?text=${encodeURIComponent(a.dataset.wa ?? "")}`;
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* menu do celular */
  const burger = raiz.querySelector<HTMLButtonElement>(".nav-burger")!;
  const drawer = raiz.querySelector<HTMLElement>(".drawer")!;
  const setDrawer = (open: boolean) => {
    drawer.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
  drawer.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setDrawer(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawer(false); });

  /* revelação ao rolar, barras e o painel do checklist */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target as HTMLElement;
      el.classList.add("in");
      el.querySelectorAll<HTMLElement>(".bar i[data-v]").forEach((i) => (i.style.width = i.dataset.v + "%"));
      if (el.classList.contains("dash")) rodarChecklist(el);
      io.unobserve(el);
    });
  }, { threshold: 0.12 });
  raiz.querySelectorAll(".rv").forEach((el) => io.observe(el));

  // Percorre os itens marcando "verificando" e depois o status final, e
  // recomeça após uma pausa. Os dados são ilustrativos e estão rotulados.
  function rodarChecklist(dash: HTMLElement) {
    const items = [...dash.querySelectorAll<HTMLLIElement>("li")];
    const bar = dash.querySelector<HTMLElement>(".dash-prog i")!;
    const count = dash.querySelector<HTMLElement>("[data-count]")!;
    const label = (li: HTMLLIElement, t: string) => (li.querySelector(".st span")!.textContent = t);
    const concluir = (li: HTMLLIElement) => { li.className = "done"; label(li, li.dataset.ok ?? ""); };
    if (REDUCED) {
      items.forEach(concluir);
      bar.style.width = "100%";
      count.textContent = String(items.length);
      return;
    }
    let i = 0;
    const reset = () => {
      items.forEach((li) => { li.className = ""; label(li, "Na fila"); });
      i = 0; bar.style.width = "0"; count.textContent = "0";
    };
    const step = () => {
      if (i >= items.length) { setTimeout(() => { reset(); setTimeout(step, 600); }, 4200); return; }
      const li = items[i];
      li.className = "run"; label(li, "Verificando");
      setTimeout(() => {
        concluir(li);
        i += 1; bar.style.width = (i / items.length) * 100 + "%"; count.textContent = String(i);
        setTimeout(step, 260);
      }, 650);
    };
    reset(); step();
  }
}
