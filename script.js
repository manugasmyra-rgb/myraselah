const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll([
  ".about-grid > *",
  ".experience-grid > *",
  ".social-slide .section-heading > *",
  ".social-art-grid figure",
  ".social-app-grid figure",
  ".social-slide .view-stats div",
  ".social-skills span",
  ".portfolio-section .container > .eyebrow",
  ".portfolio-section .section-heading",
  ".work-card",
  ".video-section .container > .eyebrow",
  ".video-section .section-heading > *",
  ".video-card",
  ".tools-section .section-heading > *",
  ".tool",
  ".training-section .section-heading > *",
  ".certificate-grid figure",
  ".contact-grid > *",
].join(", "));

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  document.body.classList.add("js-motion");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item, index) => {
    item.classList.add("reveal");
    item.style.transitionDelay = `${(index % 4) * 90}ms`;
    revealObserver.observe(item);
  });
}
