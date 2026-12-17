import React, {useCallback, useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useThemeConfig} from '@docusaurus/theme-common';
import Content from '@theme/DocSidebar/Desktop/Content';

// ============================================================
// Menu lateral no computador, em três áreas:
//   1. a árvore de páginas, com rolagem própria;
//   2. um rodapé fixo com o Fale Conosco e o botão de recolher;
//   3. recolhido, um trilho estreito só com os ícones (nome no hover);
//      clicar num ícone abre o menu, e o de um produto já o expande.
// Os itens vêm do sidebars.js: o que tem .sidebar-fale-conosco sai da
// árvore e vira o rodapé, e a linha (.sidebar-divisor) some, porque o
// rodapé já separa. No celular (DocSidebar/Mobile) nada disso muda.
// Os ícones são máscaras CSS (sidebar.css, --zx-icone-*), as mesmas
// usadas na árvore.
// ============================================================

const RODAPE = 'sidebar-fale-conosco';
const DIVISOR = 'sidebar-divisor';

function temClasse(item, classe) {
  return (item.className ?? '').split(/\s+/).includes(classe);
}

// A página aberta está neste item ou em algum filho dele?
function contem(item, path) {
  if (item.href === path) return true;
  return (item.items ?? []).some((filho) => contem(filho, path));
}

// Ícone de um item de topo, pela classe que ele tem no sidebars.js.
function iconeDe(item) {
  const produto = (item.className ?? '').match(/sidebar-produto--([\w-]+)/);
  if (produto) return produto[1];
  if (temClasse(item, 'sidebar-inicio')) return 'inicio';
  return 'pagina';
}

function Icone({nome}) {
  return <span className={`zx-icone zx-icone--${nome}`} aria-hidden="true" />;
}

// Ícone dos botões de recolher e expandir (Lucide panel-left), em SVG no
// HTML para poder girar e mexer a seta (sidebar.css, .zx-painel).
// "fechar" aponta para a esquerda; "abrir" é o mesmo desenho girado 180°.
function IconePainel({direcao}) {
  return (
    <svg
      className={`zx-painel zx-painel--${direcao}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
      <path className="zx-painel__seta" d="m16 15-3-3 3-3" />
    </svg>
  );
}

// Links do rodapé: a página da categoria e as páginas de dentro dela.
function linksDoRodape(itens) {
  return itens.flatMap((item) => [
    item.href && {label: item.label, href: item.href, icone: 'suporte'},
    ...(item.items ?? [])
      .filter((filho) => filho.href)
      .map((filho) => ({
        label: filho.label,
        href: filho.href,
        icone: /comercial/i.test(filho.label) ? 'comercial' : 'pagina',
      })),
  ]).filter(Boolean);
}

// Trilho: cada ícone só abre o menu, sem trocar de página. O de um
// produto abre o menu já com ele expandido (onAbrir recebe a posição do
// item na árvore).
function Trilho({topo, rodape, path, onExpand, onAbrir}) {
  const item = ({chave, label, icone, ativo, onClick}) => (
    <li key={chave}>
      <button
        type="button"
        className={clsx('zx-trilho__item', ativo && 'zx-trilho__item--ativo')}
        onClick={onClick}
        aria-label={`Abrir o menu: ${label}`}
        data-dica={label}>
        <Icone nome={icone} />
      </button>
    </li>
  );

  return (
    <nav className="zx-trilho" aria-label="Menu recolhido">
      <ul className="zx-trilho__lista">
        {topo.map((t, posicao) =>
          item({
            chave: `topo-${posicao}`,
            label: t.label,
            icone: iconeDe(t),
            ativo: contem(t, path),
            onClick: () => onAbrir(posicao),
          }),
        )}
      </ul>
      <ul className="zx-trilho__lista zx-trilho__lista--rodape">
        {rodape.map((r) =>
          item({
            chave: r.href,
            label: r.label,
            icone: r.icone,
            ativo: r.href === path,
            onClick: onExpand,
          }),
        )}
        <li>
          <button
            type="button"
            className="zx-trilho__item zx-trilho__item--expandir"
            onClick={onExpand}
            aria-label="Expandir menu"
            data-dica="Expandir menu">
            <IconePainel direcao="abrir" />
          </button>
        </li>
      </ul>
    </nav>
  );
}

function DocSidebarDesktop({path, sidebar, onCollapse, isHidden}) {
  const {
    docs: {
      sidebar: {hideable},
    },
  } = useThemeConfig();

  const arvore = sidebar.filter(
    (item) => !temClasse(item, RODAPE) && !temClasse(item, DIVISOR),
  );
  const rodape = linksDoRodape(sidebar.filter((item) => temClasse(item, RODAPE)));

  // Item da árvore a expandir assim que o menu abrir (clique no trilho).
  const caixa = useRef(null);
  const abrirDepois = useRef(null);

  const abrir = useCallback(
    (posicao) => {
      abrirDepois.current = posicao;
      onCollapse();
    },
    [onCollapse],
  );

  // Com o menu aberto, expande a categoria escolhida pelo próprio botão
  // dela: assim o Docusaurus recolhe as outras (autoCollapseCategories),
  // como se a pessoa tivesse clicado.
  useEffect(() => {
    const posicao = abrirDepois.current;
    if (isHidden || posicao === null) return;
    abrirDepois.current = null;
    const li = caixa.current?.querySelector('.theme-doc-sidebar-menu')?.children[posicao];
    if (!li) return;
    if (li.classList.contains('menu__list-item--collapsed')) {
      const alternar = li.querySelector(
        ':scope > .menu__list-item-collapsible > .menu__caret, :scope > .menu__list-item-collapsible > .menu__link--sublist-caret',
      );
      alternar?.click();
    }
    li.scrollIntoView({block: 'nearest'});
  }, [isHidden]);

  // Menu que acabou de abrir pelo trilho: o ícone do botão de recolher
  // faz a animação de abertura (sidebar.css, .zx-sidebar--abrindo). Não
  // vale para a primeira exibição, quando a página carrega.
  const [ocultoAntes, setOcultoAntes] = useState(isHidden);
  const [abrindo, setAbrindo] = useState(false);
  if (ocultoAntes !== isHidden) {
    setOcultoAntes(isHidden);
    setAbrindo(ocultoAntes && !isHidden);
  }

  if (isHidden) {
    return (
      <Trilho
        topo={arvore}
        rodape={rodape}
        path={path}
        onExpand={onCollapse}
        onAbrir={abrir}
      />
    );
  }

  return (
    <div
      className={clsx('zx-sidebar', abrindo && 'zx-sidebar--abrindo')}
      ref={caixa}
      onAnimationEnd={(e) => {
        if (e.target.classList?.contains('zx-painel')) setAbrindo(false);
      }}
      // O Docusaurus troca o menu pelo trilho no primeiro "transitionend"
      // que chega à faixa. Os dos botões e ícones aqui dentro (hover, giro)
      // não podem antecipar essa troca: só passa o do próprio menu.
      onTransitionEnd={(e) => {
        if (e.target !== e.currentTarget) e.stopPropagation();
      }}>
      <Content path={path} sidebar={arvore} className="zx-sidebar__arvore" />
      {(rodape.length > 0 || hideable) && (
        <div className="zx-sidebar__rodape">
          {rodape.length > 0 && (
            <ul className="zx-sidebar__atalhos">
              {rodape.map(({label, href, icone}) => (
                <li key={href}>
                  <Link
                    to={href}
                    className={clsx(
                      'zx-sidebar__atalho',
                      href === path && 'zx-sidebar__atalho--ativo',
                    )}
                    aria-current={href === path ? 'page' : undefined}>
                    <Icone nome={icone} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {hideable && (
            <button
              type="button"
              className="zx-sidebar__recolher"
              onClick={onCollapse}
              aria-label="Recolher menu"
              title="Recolher menu">
              <IconePainel direcao="fechar" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default React.memo(DocSidebarDesktop);
