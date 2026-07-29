// content.js — renderização das seções orientadas por dados.
import { CONFIG } from './config.js';
import { formatValue } from './format.js';

// Ícones das redes (SVG embutido — não depende de arquivo externo)
const ICON = {
  Instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="#fff" stroke="none"/></svg>',
  Facebook: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H17V3.64C16.7 3.6 15.75 3.5 14.65 3.5c-2.3 0-3.9 1.4-3.9 4v2.4H8v3.1h2.75V21z"/></svg>',
  WhatsApp: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-5.6c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64 2.4 1.04 2.4.7 2.84.66.44-.04 1.43-.58 1.63-1.15.2-.56.2-1.05.14-1.15z"/></svg>',
};

export function renderWords(palavras) {
  document.getElementById('words').innerHTML = (palavras || [])
    .map((w) => `<span class="word ${w.destaque ? 'hl' : ''}">${w.texto}</span>`)
    .join('');
}

export function renderHighlights(features) {
  const props = features.map((f) => f.properties);
  const limiar = CONFIG.destaques.altoRiscoLimiar;
  const maisVuln = [...props].sort((a, b) => b[CONFIG.vulnField] - a[CONFIG.vulnField])[0];
  const popAltoRisco = props.filter((p) => p[CONFIG.vulnField] >= limiar).reduce((s, p) => s + p.pop, 0);
  
  const totalPop = props.reduce((s, p) => s + p.pop, 0);
  const mediaRenda = props.reduce((s, p) => s + (p.renda * p.pop), 0) / totalPop;
  const totalComunidades = props.filter(p => p.comunidade).length;

  const cards = [
    { emoji: '🌡️', num: maisVuln[CONFIG.nameField], lab: `Bairro mais vulnerável: ${maisVuln[CONFIG.vulnField]}/100 no índice.`, src: 'Fonte: Censo 2022 + Defesa Civil' },
    { emoji: '👥', num: formatValue(popAltoRisco, 'integer'), lab: `Pessoas vivem em áreas de alto risco climático (≥ ${limiar}).`, src: 'Fonte: Censo 2022' },
    { emoji: '💰', num: formatValue(mediaRenda, 'currency'), lab: `Renda média geral, porém com grande desigualdade no território.`, src: 'Fonte: Censo 2022' },
    { emoji: '🏘️', num: totalComunidades, lab: `Bairros possuem comunidades urbanas mapeadas na cidade.`, src: 'Fonte: IBGE' },
    { emoji: '🏫', num: '241', lab: `Unidades escolares na rede municipal, estadual e privada.`, src: 'Fonte: INEP' },
    { emoji: '🏥', num: '427', lab: `Equipamentos de saúde listados no território.`, src: 'Fonte: CNES/DATASUS' },
  ];
  document.getElementById('highlights').innerHTML = cards
    .map((c) => `<div class="hl"><div class="emoji-icon">${c.emoji}</div><div class="num">${c.num}</div><div class="lab">${c.lab}</div><div class="src">${c.src}</div></div>`)
    .join('');
}

// Home mostra só os destaques; cada card leva à página da notícia (id = índice global).
export function renderNews(noticias, { somenteDestaques = true } = {}) {
  const list = noticias.map((n, i) => ({ n, i })).filter((x) => !somenteDestaques || x.n.destaque);
  document.getElementById('newsgrid').innerHTML = list.map(({ n, i }) => `
    <a class="nw" href="noticia.html?id=${i}">
      ${n.imagem ? `<img src="${n.imagem}" alt="">` : ''}
      <div class="body">
        <div class="meta">${n.data}</div>
        <h3>${n.titulo}</h3>
        <p>${n.resumo || ''}</p>
        <span class="nw-more">Ler notícia →</span>
      </div>
    </a>`).join('');
}

export function initCarousel() {
  const track = document.getElementById('newsgrid');
  const prev = document.getElementById('news-prev');
  const next = document.getElementById('news-next');
  if (!track) return;
  const step = () => Math.max(320, track.clientWidth * 0.8);
  if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
}

// Projetos/módulos das outras equipes: link externo; se for app, mostra selos de loja.
export function renderProjetos(projetos) {
  const box = document.getElementById('projetos');
  if (!box) return;
  box.innerHTML = (projetos || []).map((p) => {
    const isMapa = p.tipo === 'mapa' || p.mapavel;
    const tagLabel = p.tipo === 'hub' ? 'Fonte de Dados' : (isMapa ? 'Mapa' : 'Página própria');
    const tagCls = p.tipo === 'hub' ? 'ext' : (isMapa ? 'map' : 'ext');
    const tag = `<span class="ptag ${tagCls}">${tagLabel}</span>`;
    
    const extLink = p.externalUrl ? `<a class="proj-link ext-btn" href="${p.externalUrl}" target="_blank" rel="noopener">Ir para o site ↗</a>` : '';
    const mainBtnText = p.tipo === 'hub' ? 'Acessar base de dados ↗' : 'Saber mais →';
    const mainLink = `<a class="proj-link" href="${p.url}" ${p.tipo === 'hub' ? 'target="_blank" rel="noopener"' : ''}>${mainBtnText}</a>`;
    
    const acao = `<div class="acao-wrap" style="display:flex; align-items:center; width:100%; margin-top:10px;">${mainLink}${extLink}</div>`;
    return `<div class="proj ${p.tipo === 'hub' ? 'proj-hub' : ''}"><div class="ptags">${tag}</div><h3>${p.titulo}</h3><p>${p.desc}</p>${acao}</div>`;
  }).join('');
}

export function renderSite(site) {
  if (site.sobre) {
    document.getElementById('sobre-titulo').textContent = site.sobre.titulo || '';
    document.getElementById('sobre-texto').textContent = site.sobre.texto || '';
  }

  document.getElementById('oferece').innerHTML = (site.oferece || [])
    .map((o) => `<div class="of"><h3>${o.titulo}</h3><p>${o.desc}</p></div>`).join('');

  const c = site.contato || {};
  document.getElementById('contato-desc').textContent = c.descricao || '';
  document.getElementById('contato-info').innerHTML =
    `<a href="mailto:${c.email}">${c.email}</a><br>${c.instituicao || ''}` +
    (c.endereco ? `<br><span class="endereco">${c.endereco}</span>` : '');

  document.getElementById('redes').innerHTML = (site.redes || [])
    .map((r) => `<a class="rede" href="${r.url}" target="_blank" rel="noopener" aria-label="${r.label}" title="${r.label}">${ICON[r.label] || r.label}</a>`).join('');

  document.getElementById('links').innerHTML = (site.links || [])
    .map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('');

  // assunto do contato
  const sel = document.getElementById('f-assunto');
  if (sel) sel.innerHTML = (site.assuntos || []).map((a) => `<option>${a}</option>`).join('');

  if (site.licenca) {
    const lc = site.licenca;
    document.getElementById('licenca').innerHTML =
      `© ${lc.atualizacao} · Código sob <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener">${lc.codigo}</a> · ` +
      `Conteúdo sob <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br" target="_blank" rel="noopener">${lc.conteudo}</a> · Dados: ${lc.dados}`;
  }

  renderProjetos(site.projetos);

  const form = document.getElementById('form-contato');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('f-nome').value;
    const msg = document.getElementById('f-msg').value;
    const de = document.getElementById('f-email').value;
    const assunto = (document.getElementById('f-assunto') || {}).value || 'Contato';
    const s = encodeURIComponent(`[Observatório] ${assunto} — ${nome}`);
    const b = encodeURIComponent(`${msg}\n\n— ${nome} (${de})`);
    window.location.href = `mailto:${c.email}?subject=${s}&body=${b}`;
  });
}
