import React from 'react';
import Icon from '@site/src/components/shared/Icon';
import BoasVindas from '@site/src/components/produtos/BoasVindas';
import produtos from '@site/src/produtos';

// Abertura da página inicial de cada produto: boas-vindas com o logo
// animado (BoasVindas.jsx) e alguns destaques com ícone, na cor do
// produto (`cores` em src/produtos.js).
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
//
// `titulo` é o nome da página para leitores de tela (o título visível
// é o próprio logo).
export default function ProdutoSobre({
  produto,
  titulo,
  resumo,
  destaques = [],
  children,
}) {
  const p = produtos.find((x) => x.id === produto);

  return (
    <div
      className={`zx-sobre zx-sobre--${p.id}`}
      style={{'--zx-c1': p.cores[0], '--zx-c2': p.cores[1]}}
    >
      <BoasVindas produto={p} titulo={titulo} resumo={resumo} imprimir>
        {children}
      </BoasVindas>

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
    </div>
  );
}
