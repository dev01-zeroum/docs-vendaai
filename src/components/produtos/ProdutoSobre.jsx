import React from 'react';
import BotaoImprimir from '@site/src/components/shared/BotaoImprimir';
import Icon from '@site/src/components/shared/Icon';
import ProdutoLogo from '@site/src/components/produtos/ProdutoLogo';
import produtos from '@site/src/produtos';

// Cabeçalho da página "Sobre" de cada produto: logo, o que o produto é e
// alguns destaques com ícone, na cor do produto (`cores` em src/produtos.js).
// Cores chapadas, sem degradê.
//
// Uso no .md (com `hide_title: true` no front matter):
//
//   <ProdutoSobre
//     produto="zumdesk"
//     titulo="Sobre o Zumdesk"
//     resumo="Frase curta."
//     destaques={[{icon: 'ticket', titulo: 'Chamados', desc: '...'}]}>
//
//   Parágrafo de apresentação.
//
//   </ProdutoSobre>
export default function ProdutoSobre({
  produto,
  titulo,
  resumo,
  destaques = [],
  children,
}) {
  const p = produtos.find((x) => x.id === produto);

  return (
    <header
      className={`zx-sobre zx-sobre--${p.id}`}
      style={{'--zx-c1': p.cores[0], '--zx-c2': p.cores[1]}}
    >
      <div className="zx-sobre__painel">
        <div className="zx-sobre__topo">
          <ProdutoLogo produto={p} altura={40} />
          <BotaoImprimir />
        </div>

        <p className="zx-sobre__tipo">{p.tipo}</p>
        <h1 className="zx-sobre__titulo">{titulo}</h1>
        {resumo && <p className="zx-sobre__resumo">{resumo}</p>}
        {children && <div className="zx-sobre__texto">{children}</div>}
        {p.status && <span className="zx-sobre__status">{p.status}</span>}
      </div>

      {destaques.length > 0 && (
        <ul className="zx-sobre__destaques">
          {destaques.map((d) => (
            <li key={d.titulo} className="zx-sobre__destaque">
              <span className="zx-sobre__icone">
                <Icon name={d.icon} size={20} />
              </span>
              <strong>{d.titulo}</strong>
              <span>{d.desc}</span>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
