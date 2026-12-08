import React from 'react';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ProdutoIcone from './ProdutoIcone';

// Logo completo do produto no tema atual; sem logo completo (Dosan), o
// ícone e o nome no mesmo tamanho visual.
export default function ProdutoLogo({produto, altura = 32}) {
  const claro = useBaseUrl(produto.logo || '');
  const escuro = useBaseUrl(produto.logoBranco || '');

  if (!produto.logo) {
    return (
      <span className="produto-logo produto-logo--texto" style={{height: altura}}>
        <ProdutoIcone produto={produto} tamanho={altura} />
        <span style={{fontSize: altura * 0.8}}>{produto.nome}</span>
      </span>
    );
  }

  return (
    <ThemedImage
      className="produto-logo"
      style={{height: altura}}
      alt={produto.nome}
      data-nozoom
      sources={{light: claro, dark: escuro}}
    />
  );
}
