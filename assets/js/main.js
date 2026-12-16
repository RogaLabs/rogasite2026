/* Roga Labs · interações do site */

// ⚙️ Ajuste aqui os canais de contato
window.rogaContact = {
  email: "contato@rogalabs.com",          // e-mail que recebe os contatos do formulário
  whatsapp: "5582998012222",               // DDI + DDD + número, só dígitos
  whatsappMsg: "Olá! Vim pelo site da Roga Labs e gostaria de conversar sobre um projeto."
};

document.documentElement.classList.remove("no-js");

// Transições entre documentos dependem de páginas da mesma origem.
if (location.protocol !== "file:" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const transitionStyle = document.createElement("style");
  transitionStyle.textContent = "@view-transition{navigation:auto}";
  document.head.append(transitionStyle);
}

// Header com fundo ao rolar
const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 0);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
// Menu mobile
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
const setMenu = (open) => {
  document.body.classList.toggle("nav-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("nav-open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

// Animação de entrada
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 70}ms`;
      el.classList.add("is-in");
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add("is-in"));
}

// Manifesto: acende palavra por palavra enquanto está preso na tela
(() => {
  const section = document.querySelector(".statement");
  if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  section.classList.add("is-live");
  const track = section.querySelector(".statement__track");
  const words = [...section.querySelectorAll(".statement__pin span")];
  const update = () => {
    const box = track.getBoundingClientRect(), p = -box.top / (box.height - window.innerHeight);
    const lit = (p + 0.15) * (words.length + 2);   // começa pouco antes de prender e termina antes de soltar
    words.forEach((w, i) => w.style.setProperty("--lit", Math.min(Math.max((lit - i) / 3, 0.16), 1).toFixed(3)));
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
})();

// Ilustrações dos serviços: animam uma vez, quando boa parte já está na tela
const stages = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("is-on");
  stages.unobserve(e.target);
}), { threshold: 0.35 });
document.querySelectorAll(".stage").forEach((el) => stages.observe(el));

// Ano no rodapé
const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();

// Linha do tempo (Quem somos): botões de avançar/voltar
(() => {
  const vp = document.querySelector(".timeline__viewport");
  if (!vp) return;
  const btns = document.querySelectorAll(".tl-btn");
  const item = () => vp.querySelector(".tl__item")?.offsetWidth || 300;
  const update = () => {
    btns[0].disabled = vp.scrollLeft < 4;
    btns[1].disabled = vp.scrollLeft + vp.clientWidth >= vp.scrollWidth - 4;
  };
  btns.forEach((b) => b.addEventListener("click", () => vp.scrollBy({ left: item() * Number(b.dataset.dir), behavior: "smooth" })));
  vp.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

// Linha do tempo: arrastar com o mouse
(() => {
  const vp = document.querySelector(".timeline__viewport");
  if (!vp) return;
  let down = false, startX = 0, startLeft = 0, moved = false;
  vp.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false; startX = e.clientX; startLeft = vp.scrollLeft;
    vp.classList.add("is-dragging");
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 3) moved = true;
    vp.scrollLeft = startLeft - dx;
  });
  const end = () => {
    if (!down) return;
    down = false;
    vp.classList.remove("is-dragging");
    // devolve o encaixe suave no item mais próximo
    const w = vp.querySelector(".tl__item")?.offsetWidth || 300;
    vp.scrollTo({ left: Math.round(vp.scrollLeft / w) * w, behavior: "smooth" });
  };
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
  vp.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  vp.addEventListener("dragstart", (e) => e.preventDefault());
})();

// Galeria de projetos: botões de avançar/voltar (o toque e o trackpad rolam sozinhos)
(() => {
  const vp = document.querySelector(".gallery");
  if (!vp) return;
  const btns = document.querySelectorAll(".gallery__nav button");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const step = () => vp.querySelector(".proj").offsetWidth + 20;
  const update = () => {
    btns[0].disabled = vp.scrollLeft < 4;
    btns[1].disabled = vp.scrollLeft + vp.clientWidth >= vp.scrollWidth - 4;
  };
  btns.forEach((b) => b.addEventListener("click", () => vp.scrollBy({ left: step() * Number(b.dataset.dir), behavior: calm.matches ? "auto" : "smooth" })));
  vp.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
