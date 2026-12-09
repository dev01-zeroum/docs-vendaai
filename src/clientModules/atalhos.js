// ============================================================
// Atalhos de teclado
// ------------------------------------------------------------
//   T  troca o tema (claro/escuro), com a mesma animação do botão
//   P  imprime a página ou salva em PDF
//   /  vai para a busca (o Ctrl+K do plugin continua valendo)
//   ?  mostra esta lista
// Não disparam com o foco num campo de texto nem com Ctrl/Alt/Cmd,
// para não brigar com o que a pessoa está digitando ou com os
// atalhos do navegador.
// Registrado em docusaurus.config.js → clientModules.
// ============================================================

const ATALHOS = [
  {teclas: ['T'], desc: 'Trocar o tema (claro/escuro)'},
  {teclas: ['P'], desc: 'Imprimir ou salvar em PDF'},
  {teclas: ['/'], ou: ['Ctrl', 'K'], desc: 'Buscar'},
  {teclas: ['?'], desc: 'Mostrar os atalhos'},
  {teclas: ['Esc'], desc: 'Fechar'},
];

let painel = null;
let focoAnterior = null;

function visivel(el) {
  return el && el.getClientRects().length > 0;
}

function digitando(alvo) {
  return (
    alvo instanceof HTMLElement &&
    (alvo.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName))
  );
}

function trocarTema() {
  // O clique passa pelo transicaoTema.js, que faz a animação do círculo.
  const botao = [...document.querySelectorAll('button[class*="toggleButton"]')].find(
    visivel,
  );
  botao?.click();
}

function buscar() {
  const campo = [...document.querySelectorAll('.navbar__search-input')].find(visivel);
  campo?.focus();
}

function montarPainel() {
  painel = document.createElement('div');
  painel.className = 'atalhos';
  painel.hidden = true;
  painel.innerHTML = `
    <div class="atalhos__caixa" role="dialog" aria-modal="true" aria-labelledby="atalhos-titulo" tabindex="-1">
      <p class="atalhos__titulo" id="atalhos-titulo">Atalhos de teclado</p>
      <ul class="atalhos__lista">
        ${ATALHOS.map(
          (a) =>
            `<li><span>${a.desc}</span><span class="atalhos__teclas">${[a.teclas, a.ou]
              .filter(Boolean)
              .map((grupo) => grupo.map((t) => `<kbd>${t}</kbd>`).join(' + '))
              .join(' ou ')}</span></li>`,
        ).join('')}
      </ul>
    </div>`;
  painel.addEventListener('click', (evento) => {
    if (evento.target === painel) fecharPainel();
  });
  document.body.appendChild(painel);
}

function abrirPainel() {
  if (!painel) montarPainel();
  focoAnterior = document.activeElement;
  painel.hidden = false;
  painel.querySelector('.atalhos__caixa').focus();
}

function fecharPainel() {
  if (!painel || painel.hidden) return false;
  painel.hidden = true;
  focoAnterior?.focus?.();
  return true;
}

function aoTeclar(evento) {
  if (evento.key === 'Escape') {
    if (fecharPainel()) evento.preventDefault();
    return;
  }
  if (evento.ctrlKey || evento.metaKey || evento.altKey || evento.repeat) return;
  if (digitando(evento.target)) return;

  const acoes = {
    t: trocarTema,
    p: () => window.print(),
    '/': buscar,
    '?': () => (painel && !painel.hidden ? fecharPainel() : abrirPainel()),
  };
  const acao = acoes[evento.key.toLowerCase()];
  if (!acao) return;

  evento.preventDefault();
  if (evento.key !== '?') fecharPainel();
  acao();
}

if (typeof window !== 'undefined') {
  document.addEventListener('keydown', aoTeclar);
}
