// Lingua, uguale in tutte le pagine: inglese all'inizio, poi quella scelta dal visitatore.
let lingua = "en";
try { if (localStorage.getItem("lingua") === "it") lingua = "it"; } catch {} // memoria del browser bloccata: resta l'inglese
document.documentElement.lang = lingua; // subito, prima che la pagina appaia

/** Collega i pulsanti EN/IT; mostra() riscrive i testi, all'inizio e a ogni cambio. */
function collegaLingue(mostra) {
  const pulsanti = document.querySelectorAll("[data-lingua]");
  const applica = () => {
    document.documentElement.lang = lingua;
    pulsanti.forEach((b) => b.setAttribute("aria-pressed", b.dataset.lingua === lingua));
    mostra();
  };
  pulsanti.forEach((b) => b.addEventListener("click", () => {
    lingua = b.dataset.lingua;
    try { localStorage.setItem("lingua", lingua); } catch {}
    applica();
  }));
  applica();
}
