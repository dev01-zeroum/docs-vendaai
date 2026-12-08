// Troca de tema com o tema novo se espalhando a partir do botão, num
// círculo que cresce até cobrir a página (View Transitions API).
//
// O clique no botão do tema é interceptado e repetido dentro de
// startViewTransition: o navegador fotografa a página no tema antigo,
// espera o data-theme mudar e anima a foto nova por cima com clip-path.
// Sem a API, ou com o sistema pedindo menos movimento, a troca segue
// instantânea, como era.

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

const BOTAO = 'button[class*="toggleButton"]';
const DURACAO = 550;

function esperarTrocaDeTema() {
  const html = document.documentElement;
  const antes = html.dataset.theme;
  return new Promise((resolve) => {
    const observador = new MutationObserver(() => {
      if (html.dataset.theme !== antes) {
        observador.disconnect();
        resolve();
      }
    });
    observador.observe(html, {attributes: true, attributeFilter: ['data-theme']});
    // Rede de segurança: nunca segurar a página congelada.
    setTimeout(() => {
      observador.disconnect();
      resolve();
    }, 300);
  });
}

let repetindo = false;

function aoClicar(evento) {
  const botao = evento.target.closest?.(BOTAO);
  if (!botao || repetindo) return;
  if (!document.startViewTransition) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  evento.preventDefault();
  evento.stopImmediatePropagation();

  const caixa = botao.getBoundingClientRect();
  const x = caixa.left + caixa.width / 2;
  const y = caixa.top + caixa.height / 2;
  const raio = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const html = document.documentElement;
  html.classList.add('trocando-tema');
  const transicao = document.startViewTransition(() => {
    const trocou = esperarTrocaDeTema();
    repetindo = true;
    botao.click();
    repetindo = false;
    return trocou;
  });

  transicao.finished.finally(() => html.classList.remove('trocando-tema'));

  transicao.ready.then(() => {
    html.animate(
      {
        clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`],
      },
      {
        duration: DURACAO,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        pseudoElement: '::view-transition-new(root)',
      },
    );
  });
}

if (ExecutionEnvironment.canUseDOM) {
  // Fase de captura: chega antes do React tratar o clique.
  document.addEventListener('click', aoClicar, true);
}
