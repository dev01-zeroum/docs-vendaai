import React from 'react';
import Link from '@docusaurus/Link';
import Icon from '@site/src/components/shared/Icon';
import BoasVindas from '@site/src/components/produtos/BoasVindas';
import produtos from '@site/src/produtos';

// ============================================================
// ProdutoInicio — a "home" de um produto
// ------------------------------------------------------------
// Boas-vindas com o logo animado e um card por área da
// documentação (Atualizações, Manual...), cada um
// com o link principal e atalhos para as páginas mais usadas. Com
// `sobre`, uma prévia da página Sobre: resumo, botão e as áreas do
// produto como atalhos.
// Cores do produto vêm de `cores` em src/produtos.js.
//
// Uso no .md (com `hide_title: true`):
//   <ProdutoInicio
//     produto="vendaai"
//     areas={[{
//       icon: 'bell', titulo: 'Atualizações', desc: '...', to: '/...',
//       destaque: {rotulo: 'Última edição', texto: '...', to: '/...', novo: true},
//       links: [{label: 'Todas as edições', to: '/...'}],
//     }]}
//   />
// ============================================================
export default function ProdutoInicio({produto, resumo, areas = [], sobre}) {
  const p = produtos.find((x) => x.id === produto);

  return (
    <div
      className={`zx-inicio zx-inicio--${p.id}`}
      style={{'--zx-c1': p.cores[0], '--zx-c2': p.cores[1]}}
    >
      <BoasVindas produto={p} resumo={resumo || p.descricao} />

      <section className="zx-inicio__areas" aria-label="Áreas da documentação">
        {areas.map((a) => (
          <article key={a.titulo} className="zx-area">
            <span className="zx-area__icone">
              <Icon name={a.icon} size={22} />
            </span>
            <h2 className="zx-area__titulo">
              <Link to={a.to}>{a.titulo}</Link>
            </h2>
            <p className="zx-area__desc">{a.desc}</p>

            {a.destaque && (
              <Link to={a.destaque.to} className="zx-area__destaque">
                <span className="zx-area__destaque-rotulo">
                  {a.destaque.rotulo}
                  {a.destaque.novo && <span className="zx-area__novo">Novo</span>}
                </span>
                <span className="zx-area__destaque-texto">{a.destaque.texto}</span>
              </Link>
            )}

            {a.links?.length > 0 && (
              <ul className="zx-area__links">
                {a.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to}>
                      {l.label}
                      <Icon name="arrow" size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>

      {sobre && (
        <section className="zx-sobre-prev" aria-labelledby="zx-sobre-prev-titulo">
          <div className="zx-sobre-prev__texto">
            <p className="zx-sobre-prev__eyebrow">{sobre.eyebrow}</p>
            <h2 className="zx-sobre-prev__titulo" id="zx-sobre-prev-titulo">
              {sobre.titulo}
            </h2>
            <p className="zx-sobre-prev__desc">{sobre.texto}</p>
            <Link to={sobre.to} className="zx-sobre-prev__cta">
              {sobre.ctaLabel}
              <Icon name="arrow" size={16} />
            </Link>
          </div>
          <ul className="zx-sobre-prev__itens">
            {sobre.itens.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="zx-sobre-prev__item">
                  <span className="zx-sobre-prev__icone">
                    <Icon name={i.icon} size={18} />
                  </span>
                  {i.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
