// config.js — configuração central do módulo.
// Ajuste aqui (e nos arquivos de data/) sem tocar na lógica.

export const CONFIG = {
  // Mapa base
  map: {
    center: [-23.9635, -46.393],
    zoom: 13,
    scrollWheelZoom: false,
  },
  tileLayer: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Imagery © Esri',
    maxZoom: 19,
  },

  // Escala de cores (verde → laranja → marrom). Fonte única, usada no mapa e na legenda.
  ramp: ['#007a4a', '#747936', '#e87722', '#b7602a', '#874a33'],

  // Nomes de campos nas propriedades do GeoJSON (troque ao plugar dados reais)
  nameField: 'nome',
  vulnField: 'vuln',

  // Estilo dos polígonos
  polygonStyle: { color: '#ffffff', weight: 1, fillOpacity: 0.62 },
  polygonHover: { weight: 3, fillOpacity: 0.8 },

  // Estilo/rótulo das camadas de sobreposição (pontos e polígonos), na ordem de exibição
  camadas: [
    { key: 'escolas',      tipo: 'ponto',    arquivo: 'data/escolas.geojson',      cor: '#007a4a', label: 'Escolas' },
    { key: 'saude',        tipo: 'ponto',    arquivo: 'data/saude.geojson',        cor: '#00a3e0', label: 'Saúde' },
    { key: 'inundacao',    tipo: 'poligono', arquivo: 'data/inundacao.geojson',    cor: '#00a3e0', label: 'Área de inundação' },
    { key: 'deslizamento', tipo: 'ponto',    arquivo: 'data/deslizamento.geojson', cor: '#e87722', label: 'Risco de deslizamento' },
    { key: 'favelas',      tipo: 'poligono', arquivo: 'data/favelas.geojson',      cor: '#874a33', label: 'Comunidades' },
    { key: 'contaminadas', tipo: 'ponto',    arquivo: 'data/contaminadas.geojson', cor: '#1a1e2c', label: 'Áreas contaminadas' },
  ],

  // Campos exibidos no resumo do bairro (drawer)
  resumoCampos: [
    { prop: 'pop',          label: 'População',              type: 'integer' },
    { prop: 'renda',        label: 'Renda média',            type: 'currency' },
    { prop: 'densidade',    label: 'Densidade (hab/km²)',    type: 'integer' },
    { prop: 'setores',      label: 'Setores censitários',    type: 'integer' },
    { prop: 'pct_negra',    label: 'População negra',         type: 'percent' },
    { prop: 'pct_branca',   label: 'População branca',        type: 'percent' },
    { prop: 'pct_indigena', label: 'População indígena',      type: 'percent' },
    { prop: 'inund',        label: 'Risco de inundação',     type: 'bool' },
    { prop: 'desl',         label: 'Risco de deslizamento',  type: 'bool' },
    { prop: 'comunidade',   label: 'Comunidade urbana',      type: 'bool' },
  ],

  // Parâmetros dos destaques calculados
  destaques: { altoRiscoLimiar: 70 },

  // Caminhos dos arquivos de dados principais (camadas ficam em CONFIG.camadas)
  paths: {
    bairros:     'data/bairros.geojson',
    indicadores: 'data/indicadores.json',
    noticias:    'data/noticias.json',
    palavras:    'data/palavras.json',
    site:        'data/site.json',
  },
};
