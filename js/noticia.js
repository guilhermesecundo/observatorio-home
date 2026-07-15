// noticia.js — página de uma notícia: lê ?id= e renderiza a partir de data/noticias.json.
import { loadJSON } from './api.js';

async function main() {
  const id = Number(new URLSearchParams(location.search).get('id'));
  const el = document.getElementById('artigo');
  try {
    const noticias = await loadJSON('data/noticias.json');
    const n = noticias[id];
    if (!n) throw new Error('Notícia não encontrada.');

    document.title = `${n.titulo} · Observatório`;
    const corpo = (n.corpo || n.resumo || '')
      .split('\n\n').map((p) => `<p>${p}</p>`).join('');

    el.innerHTML = `
      ${n.imagem ? `<img class="artigo-img" src="${n.imagem}" alt="">` : ''}
      <div class="artigo-data">${n.data}</div>
      <h1>${n.titulo}</h1>
      ${corpo}`;
  } catch (err) {
    el.innerHTML = `<h1>Ops…</h1><p>${err.message}</p>
      <p><a href="index.html#noticias">← Voltar às notícias</a></p>`;
  }
}
main();
