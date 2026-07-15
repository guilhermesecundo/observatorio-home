// api.js — carregamento dos arquivos de dados.

export async function loadJSON(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Falha ao carregar ${path} (HTTP ${res.status})`);
  return res.json();
}

// Carrega várias fontes em paralelo. Recebe um objeto { chave: caminho }
// e devolve { chave: dados }.
export async function loadAll(paths) {
  const keys = Object.keys(paths);
  const results = await Promise.all(keys.map((k) => loadJSON(paths[k])));
  return Object.fromEntries(keys.map((k, i) => [k, results[i]]));
}
