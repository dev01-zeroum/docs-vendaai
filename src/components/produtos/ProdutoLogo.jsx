import React from 'react';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ProdutoIcone from './ProdutoIcone';

// Logo completo do produto no tema atual; sem logo completo (Dosan), o
// ícone e o nome no mesmo tamanho visual.
//
// Com `animado`, cada produto entra com um gesto ligado ao que ele faz
// (estilos em movimento.css, .logo-animado--<id>):
//   VendaAI  revela da esquerda e um brilho atravessa o logo
//   Zumdesk  é "digitado", com um cursor que pisca e some
//   Dosan    o caminhão chega deslizando, com linhas de velocidade
//   SeuBI    sobe de baixo para cima, como barras de gráfico
// O brilho é recortado no formato do logo (mask-image com o mesmo
// arquivo), então só as letras e o símbolo brilham, nunca o fundo.
export default function ProdutoLogo({produto, altura = 32, animado = false}) {
  const claro = useBaseUrl(produto.logo || '');
  const escuro = useBaseUrl(produto.logoBranco || '');

  let logo;
  if (!produto.logo) {
    logo = (
      <span className="produto-logo produto-logo--texto" style={{height: altura}}>
        <ProdutoIcone produto={produto} tamanho={altura} />
        <span style={{fontSize: altura * 0.8}}>{produto.nome}</span>
      </span>
    );
  } else {
    logo = (
      <ThemedImage
        className="produto-logo"
        style={{height: altura}}
        alt={produto.nome}
        data-nozoom
        sources={{light: claro, dark: escuro}}
      />
    );
  }

  if (!animado) return logo;

  return (
    <span className={`logo-animado logo-animado--${produto.id}`}>
      {logo}
      {produto.id === 'zumdesk' && (
        <span className="logo-animado__cursor" aria-hidden="true" />
      )}
      {produto.id === 'dosan' && (
        <span className="logo-animado__velocidade" aria-hidden="true" />
      )}
      {produto.id === 'vendaai' && (
        <span
          className="logo-animado__brilho"
          style={{'--logo-mascara': `url("${claro}")`}}
          aria-hidden="true"
        />
      )}
    </span>
  );
}
