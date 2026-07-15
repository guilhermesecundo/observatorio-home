// easteregg.js — mensagem no console + código Konami revela os créditos.

const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

export function initEasterEgg(equipe = []) {
  // 1) mensagem discreta no console do navegador (F12)
  console.log(
    '%c🌱 Observatório de Justiça Climática — Equipe 10',
    'color:#007a4a;font-size:16px;font-weight:bold'
  );
  console.log('%cFeito por: ' + equipe.join(', '), 'color:#e87722');
  console.log('%cDica: ↑ ↑ ↓ ↓ ← → ← → B A', 'color:#00a3e0');

  // 2) código Konami revela um cartão de créditos
  const egg = document.getElementById('egg');
  const names = document.getElementById('egg-names');
  if (names) names.innerHTML = equipe.map((n) => `<span>${n}</span>`).join('');

  let pos = 0;
  document.addEventListener('keydown', (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = key === KONAMI[pos] ? pos + 1 : (key === KONAMI[0] ? 1 : 0);
    if (pos === KONAMI.length) { egg.classList.add('open'); pos = 0; }
  });

  const close = () => egg.classList.remove('open');
  document.getElementById('egg-close').addEventListener('click', close);
  egg.addEventListener('click', (e) => { if (e.target === egg) close(); });
}
