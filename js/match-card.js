const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

themeToggle.addEventListener('click', () => {
  const isCurrentlyLight = html.classList.contains('theme-light');

  if (isCurrentlyLight) {
    // On repasse en dark
    html.classList.remove('theme-light');
    html.classList.add('theme-dark');
    themeToggle.textContent = '☀️ Light Mode';
    themeToggle.setAttribute('aria-label', 'Activer le mode clair');
  } else {
    // On force le light (écrase prefers-color-scheme)
    html.classList.remove('theme-dark');
    html.classList.add('theme-light');
    themeToggle.textContent = '🌙 Dark Mode';
    themeToggle.setAttribute('aria-label', 'Activer le mode sombre');
  }
});

// ─────────────────────────────────────────
// ANIMATION — Rotation des cotes
// ─────────────────────────────────────────

// On sélectionne tous les boutons home et away de toutes les cartes
const oddsDraw = document.querySelectorAll('.match-card__odd--draw');
const oddsHome = document.querySelectorAll('.match-card__odd--home');
const oddsAway = document.querySelectorAll('.match-card__odd--away');

// Fonction générique qui toggle la classe is-selected
function toggleOdd(button) {
  button.classList.toggle('is-selected');
}
// On attache l'écouteur à chaque bouton draw
oddsDraw.forEach(odd => {
  odd.addEventListener('click', () => toggleOdd(odd));
});

// On attache l'écouteur à chaque bouton home
oddsHome.forEach(odd => {
  odd.addEventListener('click', () => toggleOdd(odd));
});

// On attache l'écouteur à chaque bouton away
oddsAway.forEach(odd => {
  odd.addEventListener('click', () => toggleOdd(odd));
});