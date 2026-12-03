// Menu mobile : ouvre / ferme la navigation sur petit écran.
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// Agrandissement des images : tout lien .zoomable s'ouvre en grand sur la page.
const zoomables = document.querySelectorAll("a.zoomable");

if (zoomables.length) {
  const lightbox = document.createElement("dialog");
  lightbox.className = "lightbox";
  lightbox.innerHTML =
    '<button class="lightbox-close" type="button" aria-label="Fermer">&times;</button><img alt="">';
  document.body.append(lightbox);
  const image = lightbox.querySelector("img");

  zoomables.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector("img")?.alt ?? "";
      lightbox.showModal();
    });
  });

  // Fermeture : clic n'importe où (image, fond ou croix). Échap fonctionne nativement.
  lightbox.addEventListener("click", () => lightbox.close());
}
