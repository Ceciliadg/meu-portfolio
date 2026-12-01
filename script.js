// ===== Alternar tema claro/escuro (One Dream 3.0) =====
const botaoTema = document.getElementById("tema");

function aplicarTema(tema) {
  if (tema === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    if (botaoTema) botaoTema.textContent = "☀️";
  } else {
    document.documentElement.removeAttribute("data-theme");
    if (botaoTema) botaoTema.textContent = "🌙";
  }
}

const temaSalvo = localStorage.getItem("tema_onedream");
aplicarTema(temaSalvo || "light");

if (botaoTema) {
  botaoTema.addEventListener("click", () => {
    const escuroAgora =
      document.documentElement.getAttribute("data-theme") === "dark";
    const novo = escuroAgora ? "light" : "dark";
    aplicarTema(novo);
    localStorage.setItem("tema_onedream", novo);
  });
}

// ===== Barra de navegação One Dream (#barz) muda de cor ao rolar (.stick) =====
const barz = document.querySelector(".barz");
const headerEl = document.querySelector(".od-header");

function atualizarNavbar() {
  if (!barz) return;
  const limite = headerEl ? headerEl.offsetHeight + 40 : 100;
  if (window.scrollY > limite) {
    barz.classList.add("stick");
  } else {
    barz.classList.remove("stick");
  }
}

window.addEventListener("scroll", atualizarNavbar, { passive: true });
atualizarNavbar();

// ===== Rolagem suave ao clicar nos links internos =====
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const alvo = document.querySelector(href);
    if (alvo) {
      e.preventDefault();
      alvo.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ===== Abas de diagnóstico técnico e demonstrações =====
document.querySelectorAll(".inc-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const container = tab.closest(".inc-diagnostico");
    if (!container) return;
    const alvoId = tab.getAttribute("data-target");
    container.querySelectorAll(".inc-tab").forEach((t) => {
      t.classList.remove("ativo");
      t.setAttribute("aria-selected", "false");
    });
    container.querySelectorAll(".inc-panel").forEach((p) => {
      p.classList.remove("ativo");
    });
    tab.classList.add("ativo");
    tab.setAttribute("aria-selected", "true");
    const painel = container.querySelector("#" + alvoId);
    if (painel) painel.classList.add("ativo");
  });
});
