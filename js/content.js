// content.js — renderização das seções orientadas por dados.
import { CONFIG } from './config.js';
import { formatValue } from './format.js';

export function renderWords(palavras) {
  document.getElementById('words').innerHTML = (palavras || [])
    .map((w) => `<span class="word ${w.destaque ? 'hl' : ''}">${w.texto}</span>`)
    .join('');
}

// Destaques calculados a partir das feições (nada fixo no HTML).
export function renderHighlights(features) {
  const props = features.map((f) => f.properties);
  const limiar = CONFIG.destaques.altoRiscoLimiar;

  const maisVuln = [...props].sort((a, b) => b[CONFIG.vulnField] - a[CONFIG.vulnField])[0];
  const menorRenda = [...props].sort((a, b) => a.renda - b.renda)[0];
  const popAltoRisco = props.filter((p) => p[CONFIG.vulnField] >= limiar).reduce((s, p) => s + p.pop, 0);

  const cards = [
    { num: maisVuln[CONFIG.nameField],
      lab: `Bairro com maior vulnerabilidade climática: ${maisVuln[CONFIG.vulnField]}/100.`,
      src: 'Fonte: Censo 2022 (IBGE) + Defesa Civil' },
    { num: formatValue(popAltoRisco, 'integer'),
      lab: `Pessoas vivem em bairros de alta vulnerabilidade (índice ≥ ${limiar}).`,
      src: 'Fonte: Censo 2022 (IBGE)' },
    { num: menorRenda[CONFIG.nameField],
      lab: `Bairro de menor renda média: ${formatValue(menorRenda.renda, 'currency')}.`,
      src: 'Fonte: Censo 2022 (IBGE)' },
  ];

  document.getElementById('highlights').innerHTML = cards
    .map((c) => `<div class="hl"><div class="num">${c.num}</div><div class="lab">${c.lab}</div><div class="src">${c.src}</div></div>`)
    .join('');
}

export function renderNews(noticias) {
  document.getElementById('newsgrid').innerHTML = (noticias || [])
    .map((n) => `
      <article class="nw">
        ${n.imagem ? `<img src="${n.imagem}" alt="">` : ''}
        <div class="body">
          <div class="meta">${n.data}</div>
          <h3>${n.titulo}</h3>
          <p>${n.resumo || ''}</p>
        </div>
      </article>`)
    .join('');
}

// Carrossel de notícias (rolagem horizontal com botões).
export function initCarousel() {
  const track = document.getElementById('newsgrid');
  const prev = document.getElementById('news-prev');
  const next = document.getElementById('news-next');
  if (!track) return;
  const step = () => Math.max(280, track.clientWidth * 0.8);
  if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
}

// Preenche as áreas do "site" (sobre, oferece, contato, redes, links, público, créditos, licença)
// e conecta o formulário de contato (abre o app de e-mail — sem backend).
export function renderSite(site) {
  if (site.sobre) {
    document.getElementById('sobre-titulo').textContent = site.sobre.titulo || '';
    document.getElementById('sobre-texto').textContent = site.sobre.texto || '';
  }

  document.getElementById('oferece').innerHTML = (site.oferece || [])
    .map((o) => `<div class="of"><h3>${o.titulo}</h3><p>${o.desc}</p></div>`).join('');

  document.getElementById('contato-desc').textContent = site.contato.descricao || '';
  document.getElementById('contato-info').innerHTML =
    `<a href="mailto:${site.contato.email}">${site.contato.email}</a><br>${site.contato.instituicao}`;

  document.getElementById('redes').innerHTML = (site.redes || [])
    .map((r) => `<a class="rede" href="${r.url}" target="_blank" rel="noopener">${r.label}</a>`).join('');

  document.getElementById('links').innerHTML = (site.links || [])
    .map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('');

  document.getElementById('publico').innerHTML =
    'Para quem é: ' + (site.publico || []).join(' · ');

  document.getElementById('creditos').innerHTML =
    '<b>Equipe 10</b>' + (site.equipe || []).map((n) => `<span>${n}</span>`).join('');

  if (site.licenca) {
    const lc = site.licenca;
    document.getElementById('licenca').innerHTML =
      `© ${lc.atualizacao} · Código sob <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener">${lc.codigo}</a> · ` +
      `Conteúdo sob <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br" target="_blank" rel="noopener">${lc.conteudo}</a> · ` +
      `Dados: ${lc.dados}`;
  }

  const form = document.getElementById('form-contato');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('f-nome').value;
    const msg = document.getElementById('f-msg').value;
    const de = document.getElementById('f-email').value;
    const assunto = encodeURIComponent(`[Observatório] contato de ${nome}`);
    const corpo = encodeURIComponent(`${msg}\n\n— ${nome} (${de})`);
    window.location.href = `mailto:${site.contato.email}?subject=${assunto}&body=${corpo}`;
  });
}
