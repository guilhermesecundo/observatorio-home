// main.js — ponto de entrada: carrega dados e conecta os módulos.
import { CONFIG } from './config.js';
import { loadJSON, loadAll } from './api.js';
import { createMap, createChoropleth, createOverlays } from './map.js';
import { initLegend, updateLegend } from './legend.js';
import { initDrawer, openDrawer, closeDrawer } from './drawer.js';
import { initSearch } from './search.js';
import { renderWords, renderHighlights, renderNews, initCarousel, renderSite } from './content.js';
import { initBusca } from './busca.js';
import { initEasterEgg } from './easteregg.js';

// Menu (hambúrguer) no mobile
function initMenu() {
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }));
}

// Painel de camadas do mapa: minimizável
function initMapControls() {
  const panel = document.getElementById('mapctl');
  const toggle = document.getElementById('mapctl-toggle');
  if (!panel || !toggle) return;
  const set = (collapsed) => {
    panel.classList.toggle('collapsed', collapsed);
    toggle.setAttribute('aria-expanded', String(!collapsed));
  };
  toggle.addEventListener('click', () => set(!panel.classList.contains('collapsed')));
  if (window.matchMedia('(max-width:760px)').matches) set(true); // começa recolhido no celular
}

// Logo: usa a imagem oficial se existir (images/logo-coopclima.svg); senão, o texto.
function initLogo() {
  const img = document.querySelector('.logo-img');
  const fb = document.querySelector('.logo-fallback');
  if (!img || !fb) return;
  img.addEventListener('load', () => { img.hidden = false; fb.hidden = true; });
  img.addEventListener('error', () => { img.hidden = true; fb.hidden = false; });
}

async function main() {
  initMenu();
  initLogo();
  initMapControls();
  try {
    const data = await loadAll(CONFIG.paths);
    const bairros = data.bairros; // FeatureCollection

    const map = createMap();
    initLegend();
    initDrawer();

    const choropleth = createChoropleth(map, bairros, {
      onSelect: (feature) => openDrawer(feature, choropleth.focus),
    });

    // Camadas de sobreposição (cada arquivo definido em CONFIG.camadas)
    const camadasData = {};
    await Promise.all(CONFIG.camadas.map(async (cam) => {
      camadasData[cam.key] = await loadJSON(cam.arquivo);
    }));
    createOverlays(map, CONFIG.camadas, camadasData);

    // Seletor de indicador
    const select = document.getElementById('indicator');
    select.innerHTML = data.indicadores.map((i) => `<option value="${i.key}">${i.label}</option>`).join('');
    function applyIndicator(key) {
      const def = data.indicadores.find((i) => i.key === key);
      choropleth.setIndicator(def);
      const r = choropleth.range();
      updateLegend({ label: def.label, min: r.min, max: r.max, formatType: def.format });
    }
    select.addEventListener('change', (e) => applyIndicator(e.target.value));
    applyIndicator(data.indicadores[0].key);
    choropleth.fitAll();
    
    document.getElementById('reset-zoom')?.addEventListener('click', () => { choropleth.fitAll(); closeDrawer(); });
    document.getElementById('floating-reset')?.addEventListener('click', () => { choropleth.fitAll(); closeDrawer(); });
    map.on('resetview', () => choropleth.fitAll());

    // Busca
    const showOnMap = (f) => {
      document.getElementById('mapa-container').scrollIntoView({ behavior: 'smooth' });
      openDrawer(f, choropleth.focus);
    };
    initSearch(bairros.features, showOnMap);

    // Conteúdo
    renderWords(data.palavras);
    renderHighlights(bairros.features);
    renderNews(data.noticias);
    initCarousel();
    renderSite(data.site);
    initBusca({ bairros, noticias: data.noticias, onBairro: showOnMap });
    initEasterEgg(data.site.equipe);
  } catch (err) {
    console.error(err);
    document.getElementById('map').innerHTML =
      `<div style="padding:24px;color:#fff;font-family:sans-serif">
         Erro ao carregar dados: ${err.message}.<br><br>
         Rode o projeto com um <b>servidor local</b> — abrir o index.html com duplo-clique
         não funciona por causa das políticas de segurança do navegador.
       </div>`;
  }
}

main();
