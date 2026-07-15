// format.js — formatação de valores para exibição.

const LEVELS = ['Nenhum', 'Baixo', 'Médio', 'Alto'];

export function formatValue(value, type) {
  if (value === null || value === undefined || value === '') return '—';
  switch (type) {
    case 'currency': return 'R$ ' + Number(value).toLocaleString('pt-BR');
    case 'integer':  return Number(value).toLocaleString('pt-BR');
    case 'score':    return value + '/100';
    case 'percent':  return Number(value).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
    case 'level':    return LEVELS[value] ?? '—';
    case 'bool':     return value ? 'Sim' : 'Não';
    default:         return String(value);
  }
}

// Classe CSS do "tag" de nível (0–3) para o resumo.
export function levelClass(n) {
  return n <= 1 ? 't-low' : n === 2 ? 't-mid' : 't-high';
}
