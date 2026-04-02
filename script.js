const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

const revealItems = document.querySelectorAll(
  ".hero-copy, .hero-card, .feature-strip article, .price-card, .price-list, .identity-copy, .style-card, .signature-band, .contact-panel, .map-card"
);

// Menu mobile
if (menuToggle && nav) {
  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

// Animazioni reveal on scroll
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
} else {
  // Fallback per browser vecchi
  revealItems.forEach((item) => {
    item.classList.add("reveal", "is-visible");
  });
}
