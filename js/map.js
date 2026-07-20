// map.js — tudo relacionado ao mapa (Leaflet é global, via CDN).
import { CONFIG } from './config.js';

// ---- Escala de cores ----
export function rangeOf(features, prop) {
  const vals = features.map((f) => f.properties[prop]).filter((v) => typeof v === 'number');
  return { min: Math.min(...vals), max: Math.max(...vals) };
}

export function colorScale(value, range, ramp = CONFIG.ramp) {
  if (typeof value !== 'number' || range.max === range.min) return ramp[Math.floor(ramp.length / 2)];
  const i = Math.floor(((value - range.min) / (range.max - range.min)) * ramp.length);
  return ramp[Math.max(0, Math.min(ramp.length - 1, i))];
}

// ---- Mapa base ----
export function createMap() {
  const map = L.map('map', {
    zoomControl: true,
    scrollWheelZoom: CONFIG.map.scrollWheelZoom,
  }).setView(CONFIG.map.center, CONFIG.map.zoom);

  L.tileLayer(CONFIG.tileLayer.url, {
    attribution: CONFIG.tileLayer.attribution,
    maxZoom: CONFIG.tileLayer.maxZoom,
  }).addTo(map);

  // Ctrl to zoom
  map.scrollWheelZoom.disable();
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Control') map.scrollWheelZoom.enable();
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'Control') map.scrollWheelZoom.disable();
  });

  return map;
}

// ---- Camada coroplética ----
// Retorna uma API: setIndicator(def), focus(nome), range().
export function createChoropleth(map, geojson, { onSelect }) {
  let current = null; // definição do indicador atual

  function paint(layer) {
    if (!current) return;
    const range = rangeOf(geojson.features, current.prop);
    layer.setStyle({
      ...CONFIG.polygonStyle,
      fillColor: colorScale(layer.feature.properties[current.prop], range),
    });
  }

  const geoLayer = L.geoJSON(geojson, {
    style: () => CONFIG.polygonStyle,
    onEachFeature: (feature, layer) => {
      const p = feature.properties;
      const t = `<b>${p[CONFIG.nameField]}</b><br>População: ${p.pop.toLocaleString('pt-BR')}<br>Vulnerabilidade: ${p.vuln}`;
      layer.bindTooltip(t);
      layer.on('mouseover', () => layer.setStyle(CONFIG.polygonHover));
      layer.on('mouseout', () => paint(layer));
      layer.on('click', () => onSelect(feature));
    },
  }).addTo(map);

  return {
    setIndicator(def) {
      current = def;
      geoLayer.eachLayer(paint);
    },
    focus(name) {
      geoLayer.eachLayer((layer) => {
        if (layer.feature.properties[CONFIG.nameField] === name) {
          map.fitBounds(layer.getBounds(), { padding: [60, 60] });
        }
      });
    },
    range() {
      return current ? rangeOf(geojson.features, current.prop) : null;
    },
    fitAll() {
      map.fitBounds(geoLayer.getBounds(), { padding: [20, 20] });
    },
  };
}

// ---- Camadas de sobreposição (pontos e polígonos) ----
// camadas: CONFIG.camadas; dataByKey: { key -> GeoJSON }.
// Renderiza os checkboxes de liga/desliga em #layers.
export function createOverlays(map, camadas, dataByKey) {
  const container = document.getElementById('layers');
  container.innerHTML = '';

  camadas.forEach((cam) => {
    const gj = dataByKey[cam.key];
    let layer;

    if (cam.tipo === 'poligono') {
      layer = L.geoJSON(gj, {
        style: () => ({ color: cam.cor, weight: 1, fillColor: cam.cor, fillOpacity: 0.35 }),
      });
    } else {
      layer = L.layerGroup();
      (gj.features || []).forEach((f) => {
        const [lng, lat] = f.geometry.coordinates;
        const p = f.properties || {};
        const nome = p.nome || cam.label;
        const aprox = p.aprox ? ' <em>(local aproximado)</em>' : '';
        let extra = '';
        if (p.tipo) extra += `<div class="pop-tipo">${p.tipo}</div>`;
        if (p.rede) extra += `<div><b>Rede:</b> ${p.rede}</div>`;
        if (p.etapas) extra += `<div><b>Etapas:</b> ${p.etapas.join(', ')}</div>`;
        if (p.especialidades) extra += `<div><b>Serviços:</b> ${p.especialidades.join(', ')}</div>`;
        const popup = `<div class="pop"><h4>${nome}</h4>${extra}${aprox}</div>`;
        L.circleMarker([lat, lng], {
          radius: 6, color: '#ffffff', weight: 1.5, fillColor: cam.cor, fillOpacity: 1,
        }).bindPopup(popup).addTo(layer);
      });
    }

    const id = 'ly-' + cam.key;
    const count = cam.tipo === 'ponto' ? (gj.features || []).length : 0;
    const labelExt = count > 0 ? `${cam.label} (${count})` : cam.label;
    
    container.insertAdjacentHTML('beforeend',
      `<label class="lyr">
         <input type="checkbox" id="${id}">
         <span class="dot" style="background:${cam.cor}"></span>${labelExt}
       </label>`);

    const checkbox = container.querySelector('#' + id);
    checkbox.addEventListener('change', (e) => {
      if (e.target.checked) layer.addTo(map);
      else map.removeLayer(layer);
    });
  });
}
