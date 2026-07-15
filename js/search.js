// search.js — busca de bairro (com autocomplete via <datalist>).
import { CONFIG } from './config.js';

const normalize = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

// features: array de Feature; onSelect(feature): callback ao encontrar.
export function initSearch(features, onSelect) {
  const input = document.getElementById('q');

  document.getElementById('bairrolist').innerHTML =
    features.map((f) => `<option value="${f.properties[CONFIG.nameField]}">`).join('');

  function run() {
    const q = normalize(input.value);
    if (!q) return;
    const match =
      features.find((f) => normalize(f.properties[CONFIG.nameField]) === q) ||
      features.find((f) => normalize(f.properties[CONFIG.nameField]).includes(q));
    if (match) onSelect(match);
  }

  document.getElementById('go').addEventListener('click', run);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') run(); });
}
