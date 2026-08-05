// drawer.js — painel lateral com o resumo do bairro.
import { CONFIG } from './config.js';
import { formatValue, levelClass } from './format.js';

const el = {};

export function initDrawer() {
  el.root = document.getElementById('drawer');
  el.name = document.getElementById('dname');
  el.sub  = document.getElementById('dvuln');
  el.body = document.getElementById('dbody');
  document.getElementById('dclose').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

// feature: Feature do GeoJSON. onFocus(nome): opcional, para aproximar o mapa.
export function openDrawer(feature, onFocus) {
  const p = feature.properties;

  el.name.textContent = p[CONFIG.nameField];
  el.sub.innerHTML = `Vulnerabilidade climática: <b>${formatValue(p[CONFIG.vulnField], 'score')}</b>`;

  el.body.innerHTML = CONFIG.resumoCampos.map((campo) => {
    const raw = p[campo.prop];
    const valor = campo.type === 'level'
      ? `<span class="tag ${levelClass(raw)}">${formatValue(raw, 'level')}</span>`
      : formatValue(raw, campo.type);
    return `<div class="stat"><span class="k">${campo.label}</span><span class="v">${valor}</span></div>`;
  }).join('');

  el.root.classList.add('open');
  if (onFocus) onFocus(p[CONFIG.nameField]);
}

export function closeDrawer() {
  el.root.classList.remove('open');
}
