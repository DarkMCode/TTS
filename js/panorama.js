// Visualiseur de backgrounds 360° (Pannellum).
// La bibliothèque et la première image ne sont chargées que lorsque le visualiseur arrive à l'écran.

const container = document.getElementById("panorama");
const buttons = document.querySelectorAll(".pano-controls [data-pano]");
const PANNELLUM = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum";

let viewer = null;

function loadPannellum() {
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = `${PANNELLUM}.css`;
  document.head.append(css);

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `${PANNELLUM}.js`;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
}

function show(src) {
  if (viewer) viewer.destroy();
  viewer = pannellum.viewer(container, {
    type: "equirectangular",
    panorama: src,
    autoLoad: true,
    showControls: false,
  });
  buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pano === src)));
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (window.pannellum) show(button.dataset.pano);
  });
});

new IntersectionObserver(async (entries, observer) => {
  if (!entries[0].isIntersecting) return;
  observer.disconnect();
  await loadPannellum();
  show(buttons[0].dataset.pano);
}, { rootMargin: "200px" }).observe(container);
