// busca.js — busca global simples (bairros, notícias e seções).
import { CONFIG } from './config.js';

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function initBusca({ bairros, noticias, onBairro }) {
  const overlay = document.getElementById('busca');
  const input = document.getElementById('busca-input');
  const results = document.getElementById('busca-results');
  const btn = document.getElementById('busca-btn');
  if (!overlay || !btn) return;

  const secoes = [
    ['Sobre o observatório', '#observatorio'], ['O que é justiça climática', '#justica'],
    ['Indicadores em destaque', '#destaques'], ['Projetos e módulos', '#projetos-section'],
    ['Notícias', '#noticias'], ['Contato', '#contato'],
  ];
  const index = [
    ...secoes.map(([t, a]) => ({ tipo: 'Seção', titulo: t, acao: () => { close(); location.hash = a; } })),
    ...(noticias || []).map((n, i) => ({ tipo: 'Notícia', titulo: n.titulo, acao: () => { location.href = 'noticia.html?id=' + i; } })),
    ...bairros.features.map((f) => ({ tipo: 'Bairro', titulo: f.properties[CONFIG.nameField], acao: () => { close(); onBairro(f); } })),
  ];

  const open = () => { overlay.classList.add('open'); input.value = ''; render(''); input.focus(); };
  const close = () => overlay.classList.remove('open');

  function render(q) {
    const nq = norm(q);
    const hits = nq ? index.filter((x) => norm(x.titulo).includes(nq)).slice(0, 8) : [];
    results.innerHTML = hits.length
      ? hits.map((h) => `<button class="bres" data-i="${index.indexOf(h)}"><span class="btipo">${h.tipo}</span>${h.titulo}</button>`).join('')
      : (nq ? '<div class="bempty">Nada encontrado</div>' : '<div class="bempty">Digite para buscar bairros, notícias ou seções.</div>');
  }

  input.addEventListener('input', (e) => render(e.target.value));
  results.addEventListener('click', (e) => { const b = e.target.closest('.bres'); if (b) index[+b.dataset.i].acao(); });
  btn.addEventListener('click', open);
  document.getElementById('busca-close').addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
    if (e.key === 'Escape') close();
  });
}
