/* ============================================================
   JERUSHA GERARD — PORTFOLIO INTERACTIONS
   ============================================================ */

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

/* ---------- Theme toggle ---------- */
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  if (theme === "light") root.setAttribute("data-theme", "light");
  else root.removeAttribute("data-theme");

  localStorage.setItem("theme", theme);

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    const icon = themeToggle.querySelector(".icon");
    if (icon) icon.textContent = theme === "light" ? "☀" : "☾";
  }
}

(function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved) applyTheme(saved);
  else applyTheme("dark");
})();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(current === "light" ? "dark" : "light");
  });
}

/* ---------- Footer year ---------- */
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll("[data-reveal], .fade-in");

revealEls.forEach((el) => {
  const delay = el.getAttribute("data-delay");
  if (delay) el.style.setProperty("--reveal-delay", delay);
});

if (reduceMotion) {
  revealEls.forEach((el) => {
    el.classList.add("is-visible", "visible");
    el.querySelectorAll?.(".word").forEach((w) => w.classList.add("is-visible"));
  });
} else {
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible", "visible");
        entry.target.querySelectorAll?.(".word").forEach((w) => w.classList.add("is-visible"));
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));

  // Hero words animate immediately on load
  window.addEventListener("load", () => {
    document.querySelectorAll(".hero-title .word").forEach((w) => w.classList.add("is-visible"));
  });
}

/* ---------- Scroll progress bar ---------- */
const progressBar = document.querySelector(".progress-bar");
if (progressBar) {
  const updateProgress = () => {
    const scroll = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = height > 0 ? (scroll / height) * 100 : 0;
    progressBar.style.width = progress + "%";
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

/* ---------- Cursor glow (desktop only) ---------- */
const cursorGlow = document.querySelector(".cursor-glow");
if (cursorGlow && finePointer && !reduceMotion) {
  let gx = 0, gy = 0, cx = 0, cy = 0;
  document.addEventListener("mousemove", (e) => {
    gx = e.clientX; gy = e.clientY;
    cursorGlow.style.opacity = "1";
  });
  document.addEventListener("mouseleave", () => { cursorGlow.style.opacity = "0"; });

  const raf = () => {
    cx += (gx - cx) * 0.12;
    cy += (gy - cy) * 0.12;
    cursorGlow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(raf);
  };
  raf();
}

/* ---------- Magnetic buttons ---------- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ---------- Hero orb parallax ---------- */
const orbs = document.querySelectorAll(".hero-orb");
if (orbs.length && !reduceMotion) {
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      orbs.forEach((orb, i) => {
        const speed = i === 0 ? 0.15 : -0.1;
        orb.style.transform = `translateY(${y * speed}px)`;
      });
    },
    { passive: true }
  );
}

/* ---------- Header hide/show on scroll ---------- */
const header = document.querySelector(".site-header");
if (header) {
  let lastY = 0;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (y > lastY && y > 200) header.style.transform = "translateY(-100%)";
      else header.style.transform = "translateY(0)";
      header.style.transition = "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
      lastY = y;
    },
    { passive: true }
  );
}

/* ============================================================
   CASE-STUDY PAGE HELPERS (dialogs + slideshow)
   Preserved from original so Hairoscope/Medictionary/Tenter work.
   ============================================================ */

/* ---------- Dialog handling ---------- */
function openDialog(id) {
  const dlg = document.getElementById(id);
  if (dlg && dlg.showModal) dlg.showModal();
}
function closeDialog(dlg) {
  if (dlg && dlg.close) dlg.close();
}
document.addEventListener("click", (e) => {
  const openBtn = e.target.closest("[data-open-dialog]");
  if (openBtn) { openDialog(openBtn.getAttribute("data-open-dialog")); return; }
  const closeBtn = e.target.closest("[data-close-dialog]");
  if (closeBtn) closeDialog(closeBtn.closest("dialog"));
});

/* ---------- Slideshow ---------- */
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  if (!slides.length) return;
  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  if (dots[currentSlide]) dots[currentSlide].classList.add("active");
}
function changeSlide(direction) { showSlide(currentSlide + direction); }
function goToSlide(index) { showSlide(index); }

document.addEventListener("DOMContentLoaded", () => {
  if (slides.length) showSlide(0);
});

// expose for inline onclick handlers on case-study pages
window.changeSlide = changeSlide;
window.goToSlide = goToSlide;
window.openDialog = openDialog;
