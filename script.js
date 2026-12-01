const topbar = document.querySelector("#topbar");
const updateScrollEffects = () => {
  const scrollY = window.scrollY;
  topbar?.classList.toggle("is-scrolled", scrollY > 24);
};
window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();

const welcomeKey = "anjum-portfolio-welcomed";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const navigationEntry = performance.getEntriesByType("navigation")[0];
const isRefresh = navigationEntry?.type === "reload";
let hasWelcomed = false;
try {
  hasWelcomed = sessionStorage.getItem(welcomeKey) === "true";
} catch {
  hasWelcomed = true;
}

if ((!hasWelcomed || isRefresh) && !reduceMotion) {
  const welcome = document.createElement("div");
  welcome.className = "welcome-screen";
  welcome.setAttribute("role", "dialog");
  welcome.setAttribute("aria-modal", "true");
  welcome.setAttribute("aria-label", "Welcome to Anjum Al Shafi's portfolio");
  welcome.innerHTML = `
    <div class="welcome-shapes" aria-hidden="true">
      <span class="welcome-orbit welcome-orbit--one"></span>
      <span class="welcome-orbit welcome-orbit--two"></span>
      <span class="welcome-shape welcome-shape--circle welcome-shape--one"></span>
      <span class="welcome-shape welcome-shape--square welcome-shape--two"></span>
      <span class="welcome-shape welcome-shape--triangle welcome-shape--three"></span>
      <span class="welcome-shape welcome-shape--circle welcome-shape--four"></span>
      <span class="welcome-shape welcome-shape--square welcome-shape--five"></span>
      <span class="welcome-shape welcome-shape--triangle welcome-shape--six"></span>
    </div>
    <div class="welcome-card">
      <p class="welcome-kicker">Rajshahi, Bangladesh</p>
      <p class="welcome-label">Welcome to my portfolio</p>
      <h2>Hi, I'm Shafi.</h2>
      <span class="welcome-rule" aria-hidden="true"></span>
      <p class="welcome-subtitle">Student · Innovator · Tech enthusiast</p>
      <button class="welcome-skip" type="button">Skip intro <span aria-hidden="true">↗</span></button>
    </div>`;
  document.body.prepend(welcome);

  const closeWelcome = () => {
    if (welcome.classList.contains("is-leaving")) return;
    welcome.classList.add("is-leaving");
    window.setTimeout(() => welcome.remove(), 650);
  };

  try {
    sessionStorage.setItem(welcomeKey, "true");
  } catch {}

  welcome.querySelector(".welcome-skip").addEventListener("click", closeWelcome);
  welcome.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeWelcome();
  });
  welcome.querySelector(".welcome-skip").focus();
  window.setTimeout(closeWelcome, 2600);
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

const filters = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");
filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.setAttribute("aria-pressed", String(item === filter)));
    projectCards.forEach((card) => {
      const matches = filter.dataset.filter === "all" || card.dataset.category === filter.dataset.filter;
      card.classList.toggle("is-hidden", !matches);
      if (matches) card.classList.add("is-visible");
    });
  });
});

const modal = document.querySelector("#project-modal");
const modalImage = document.querySelector("#modal-image");
if (modal && modalImage) {
  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      const needsLetterbox = card.id !== "project-bdoaa";
      modal.classList.toggle("modal--letterbox", needsLetterbox);
      modal.classList.toggle("modal--poster", card.id === "project-bdoaa");
      modal.classList.toggle("modal--landscape", needsLetterbox);
      modalImage.src = card.dataset.image;
      modalImage.alt = card.querySelector("img").alt;
      document.querySelector("#modal-title").textContent = card.dataset.title;
      document.querySelector("#modal-category").textContent = card.dataset.type;
      document.querySelector("#modal-description").textContent = card.dataset.description;
      const tags = document.querySelector("#modal-tags");
      tags.replaceChildren(...card.dataset.tags.split(",").map((label) => {
        const tag = document.createElement("span");
        tag.textContent = label.trim();
        return tag;
      }));
      modal.showModal();
    });
  });
  document.querySelector(".modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
}

const copyEmail = document.querySelector("#copy-email");
const toast = document.querySelector("#toast");
if (copyEmail && toast) {
  let toastTimer;
  copyEmail.addEventListener("click", async () => {
    const email = copyEmail.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = "Email copied to clipboard";
    } catch {
      toast.textContent = email;
    }
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  });
}