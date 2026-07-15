// noticias.js — lista cronológica de todas as notícias.
import { loadJSON } from './api.js';

async function main() {
  const list = document.getElementById('lista');
  try {
    const noticias = await loadJSON('data/noticias.json');
    list.innerHTML = noticias.map((n, i) => `
      <a class="nrow" href="noticia.html?id=${i}">
        ${n.imagem ? `<img src="${n.imagem}" alt="">` : ''}
        <div class="nrow-body">
          <div class="meta">${n.data}</div>
          <h3>${n.titulo}</h3>
          <p>${n.resumo || ''}</p>
        </div>
      </a>`).join('');
  } catch (err) {
    list.innerHTML = `<p>Erro ao carregar notícias: ${err.message}. Rode com um servidor local.</p>`;
  }
}
main();
