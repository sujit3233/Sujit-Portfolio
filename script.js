(() => {
  "use strict";
  const root = document.documentElement;
  const button = document.getElementById("theme");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  function applyTheme(value) {
    root.dataset.theme = value;
    button.setAttribute("aria-label", value === "dark" ? "Switch to light mode" : "Switch to dark mode");
    themeColor.content = value === "dark" ? "#0b101b" : "#eef2f7";
  }
  let saved;
  try { saved = localStorage.getItem("sujit-portfolio-theme"); } catch {}
  applyTheme(saved === "light" ? "light" : "dark");
  button.addEventListener("click", () => {
    const value = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(value);
    try { localStorage.setItem("sujit-portfolio-theme", value); } catch {}
  });
  const menu = document.getElementById("menu");
  const navigation = document.getElementById("navigation");
  function setOpen(value) {
    navigation.classList.toggle("open", value);
    menu.setAttribute("aria-expanded", String(value));
  }
  menu.addEventListener("click", () => setOpen(menu.getAttribute("aria-expanded") !== "true"));
  navigation.addEventListener("click", event => { if (event.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { setOpen(false); menu.focus(); } });
  document.addEventListener("click", event => { if (!navigation.contains(event.target) && !menu.contains(event.target)) setOpen(false); });
  document.getElementById("year").textContent = new Date().getFullYear();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("reveal"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".project,.skill,.journey").forEach(el => observer.observe(el));
  }
})();