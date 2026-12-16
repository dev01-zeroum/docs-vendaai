// ============================================================
// Movimento ao rolar a página
// ------------------------------------------------------------
// 1. Cards, figuras e blocos que ainda estão abaixo da dobra
//    aparecem com um fade de baixo para cima ao entrar na tela.
//    O que já está visível ao abrir a página não anima (senão
//    piscaria: o HTML do servidor já foi pintado).
// 2. Stepper (.lista-card com <ol>): cada passo "acende" e a
//    trilha até o próximo se preenche conforme a leitura avança.
// 3. Barra de leitura no topo, só em páginas longas.
//
// Com o sistema pedindo menos movimento, nada disso roda. Na
// impressão, o CSS (movimento.css) mostra tudo como está.
// Registrado em docusaurus.config.js → clientModules.
// ============================================================

const REVELAR = [
  '.zx-produto',
  '.landing-tipo',
  '.landing-edicao',
  '.link-card',
  '.canal-card',
  '.porque-card',
  '.param-card',
  '.cta-card',
  '.lista-card',
  '.habilitar-card',
  '.contato-card',
  '.fc-canal',
  '.fc-ajuda__item',
  '.fc-produto',
  '.fc-indique',
  '.fc-cta',
  '.fluxo',
  '.print-pontos',
  '.antes-depois',
  '.theme-doc-markdown figure',
].join(',');

const PASSOS = '.lista-card__raw > ol > li';

let observadores = [];
let barra = null;
let pedidoDeQuadro = 0;

function poucoMovimento() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function abaixoDaDobra(el) {
  return el.getBoundingClientRect().top > window.innerHeight * 0.92;
}

function observar(callback, opcoes) {
  const obs = new IntersectionObserver(callback, opcoes);
  observadores.push(obs);
  return obs;
}

// ----- 1. Aparecer ao rolar -----
function prepararRevelar() {
  // O clique no sumário também chama onRouteDidUpdate e desliga os
  // observadores: o que ainda esperava a rolagem (.revelar sem
  // .revelado) volta a ser observado, senão ficaria invisível.
  const alvos = [...document.querySelectorAll(REVELAR)].filter((el) =>
    el.classList.contains('revelar')
      ? !el.classList.contains('revelado')
      : !el.closest('.revelar') && abaixoDaDobra(el),
  );
  if (!alvos.length) return;

  const obs = observar(
    (entradas) => {
      // Os que entram juntos (uma linha de cards) aparecem em cascata.
      let ordem = 0;
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.style.setProperty('--revelar-atraso', `${Math.min(ordem, 5) * 70}ms`);
        e.target.classList.add('revelado');
        obs.unobserve(e.target);
        ordem += 1;
      }
    },
    {rootMargin: '0px 0px -8% 0px'},
  );

  for (const el of alvos) {
    el.classList.add('revelar');
    obs.observe(el);
    // Terminada a entrada, as classes saem: senão a transição lenta
    // (com atraso) ficaria valendo também para o hover dos cards.
    // Fluxo e PrintPontos ficam: as animações de dentro dependem delas.
    if (!el.matches('.fluxo, .print-pontos')) {
      el.addEventListener('transitionend', function fim(evento) {
        if (evento.target !== el || evento.propertyName !== 'opacity') return;
        el.classList.remove('revelar', 'revelado');
        el.style.removeProperty('--revelar-atraso');
        el.removeEventListener('transitionend', fim);
      });
    }
  }
}

// ----- 2. Stepper que acende -----
function prepararPassos() {
  const passos = document.querySelectorAll(PASSOS);
  if (!passos.length) return;

  const obs = observar(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('passo-visto');
        obs.unobserve(e.target);
      }
    },
    // Acende quando o passo passa da faixa dos 70% da altura da tela.
    {rootMargin: '0px 0px -30% 0px'},
  );

  for (const li of passos) {
    li.classList.add('passo');
    if (abaixoDaDobra(li)) obs.observe(li);
    else li.classList.add('passo-visto');
  }
}

// ----- 3. Barra de leitura -----
function atualizarBarra() {
  pedidoDeQuadro = 0;
  if (!barra) return;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progresso = total > 0 ? Math.min(window.scrollY / total, 1) : 0;
  barra.style.transform = `scaleX(${progresso})`;
}

function aoRolar() {
  if (!pedidoDeQuadro) pedidoDeQuadro = window.requestAnimationFrame(atualizarBarra);
}

function prepararBarra() {
  // Só vale a pena onde há o que rolar: manuais, boletins.
  const longa =
    document.querySelector('.theme-doc-markdown') &&
    document.documentElement.scrollHeight > window.innerHeight * 2.5;

  if (!barra) {
    barra = document.createElement('div');
    barra.className = 'barra-leitura';
    barra.setAttribute('aria-hidden', 'true');
    document.body.appendChild(barra);
    window.addEventListener('scroll', aoRolar, {passive: true});
    window.addEventListener('resize', aoRolar, {passive: true});
  }
  barra.hidden = !longa;
  atualizarBarra();
}

function aplicar() {
  observadores.forEach((o) => o.disconnect());
  observadores = [];
  prepararBarra();
  if (poucoMovimento() || !('IntersectionObserver' in window)) return;
  prepararRevelar();
  prepararPassos();
}

export function onRouteDidUpdate() {
  if (typeof window === 'undefined') return;
  // O DOM da nova rota só existe depois do próximo paint.
  window.requestAnimationFrame(aplicar);
}
