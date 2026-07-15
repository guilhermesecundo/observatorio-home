// legend.js — barra-legenda em degradê.
import { CONFIG } from './config.js';
import { formatValue } from './format.js';

// Pinta a barra a partir da rampa (fonte única em CONFIG.ramp).
export function initLegend() {
  const bar = document.querySelector('.gradbar');
  if (bar) bar.style.background = `linear-gradient(90deg, ${CONFIG.ramp.join(', ')})`;
}

export function updateLegend({ label, min, max, formatType }) {
  document.getElementById('legtitle').textContent = label;
  document.getElementById('legmin').textContent = formatValue(min, formatType);
  document.getElementById('legmax').textContent = formatValue(max, formatType);
}
