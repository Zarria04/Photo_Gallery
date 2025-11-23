// script.js

// --- Configuration / texte initial (hardcodé comme demandé) ---
const ORIGINAL_CAPTION = "Image originale — aucune photo sélectionnée.";
const ORIGINAL_BG = ""; // vide = pas d'image en background

// Fonction utilitaire: met à jour la grande image et la légende
function updateLargeView({url = ORIGINAL_BG, caption = ORIGINAL_CAPTION} = {}) {
  const largeImage = document.getElementById('largeImage');
  const largeCaption = document.getElementById('largeCaption');

  // background
  if (url) {
    largeImage.style.backgroundImage = `url("${url}")`;
  } else {
    largeImage.style.backgroundImage = '';
  }

  // caption
  largeCaption.textContent = caption;
}

// Fonction appelée au chargement -> ajouter tabindex aux miniatures et listeners
function initGallery() {
  console.log("initGallery() appelé — ajout des tabindex et listeners"); // vérification console

  const thumbContainer = document.getElementById('thumbList');
  const thumbFigures = thumbContainer.querySelectorAll('figure.thumb');

  // Boucle sur chaque figure (exigence: ajouter tabindex via JS, pas en HTML)
  for (let i = 0; i < thumbFigures.length; i++) {
    const fig = thumbFigures[i];
    const img = fig.querySelector('img');

    // Ajout du tabindex pour rendre l'image focusable par clavier
    // Nous l'ajoutons sur l'élément <img> pour qu'il reçoive focus et events.
    img.setAttribute('tabindex', '0');

    // On peut stocker les données utiles
    const largeURL = img.dataset.large || '';
    const altText = img.alt || '';

    // --- Mouse events ---
    img.addEventListener('mouseover', function () {
      console.log(`mouseover sur miniature #${i} -> ${altText}`);
      updateLargeView({url: largeURL, caption: altText});
    });

    img.addEventListener('mouseleave', function () {
      console.log(`mouseleave miniature #${i}`);
      // hardcoded restore
      updateLargeView({url: ORIGINAL_BG, caption: ORIGINAL_CAPTION});
    });

    // --- Focus / Blur events (exigés) ---
    img.addEventListener('focus', function () {
      console.log(`focus sur miniature #${i} -> ${altText}`);
      updateLargeView({url: largeURL, caption: altText});
    });

    img.addEventListener('blur', function () {
      console.log(`blur miniature #${i}`);
      // hardcoded restore
      updateLargeView({url: ORIGINAL_BG, caption: ORIGINAL_CAPTION});
    });

    // --- Optional: support clavier Enter ou Space pour sélectionner explicitement ---
    img.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        console.log(`activation clavier miniature #${i}`);
        // Garde la sélection affichée (pas de hard-reset immédiat)
        updateLargeView({url: largeURL, caption: altText});
      }
    });
  }

  // Ajout d'un listener onload sur window? ici on est déjà dans initGallery
  console.log("Tous les listeners ont été ajoutés.");
}

// Ajout d'un listener onload global
window.addEventListener('load', function () {
  console.log("window.load déclenché — appel initGallery()");
  initGallery();
});
