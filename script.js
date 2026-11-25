// ZEE Restoranta contact and ordering interactions.
const WHATSAPP_NUMBER = "2349060419079";

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".order-dish").forEach(button => {
  button.addEventListener("click", () => {
    const dish = button.dataset.dish;
    const message = `Hello ZEE Restoranta, I would like to order ${dish}. Please let me know the price and availability. Thank you!`;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  });
});

// Menu category filters and live search are combined so visitors can narrow
// the displayed dishes using either control.
const menuCards = [...document.querySelectorAll(".food-card[data-category]")];
const filterButtons = [...document.querySelectorAll(".filter-button")];
const menuSearch = document.getElementById("menu-search");
const menuEmpty = document.querySelector(".menu-empty");
const menuResults = document.querySelector(".menu-results");
let selectedCategory = "all";

function filterMenu() {
  const query = (menuSearch?.value || "").trim().toLocaleLowerCase();
  let visibleCount = 0;

  menuCards.forEach(card => {
    const categoryMatches = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const textMatches = !query || card.textContent.toLocaleLowerCase().includes(query);
    const visible = categoryMatches && textMatches;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  if (menuEmpty) menuEmpty.hidden = visibleCount !== 0;
  if (menuResults) menuResults.textContent = `${visibleCount} ${visibleCount === 1 ? "dish" : "dishes"} shown`;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category || "all";
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    filterMenu();
  });
});
menuSearch?.addEventListener("input", filterMenu);
filterMenu();

// Native dialog provides keyboard handling and an accessible image lightbox.
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxClose = lightbox?.querySelector(".lightbox-close");

document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    if (!lightbox || !lightboxImage || !image) return;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.showModal();
  });
});

lightboxClose?.addEventListener("click", () => lightbox?.close());
lightbox?.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});

// Reveal sections as they enter the viewport; retain content visibility when
// IntersectionObserver is unavailable or reduced motion is requested.
const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll("main section").forEach(section => {
    section.classList.add("js-reveal");
    revealObserver.observe(section);
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const backToTop = document.querySelector(".back-to-top");
if (backToTop) {
  const updateBackToTop = () => backToTop.classList.toggle("visible", window.scrollY > 500);
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
