import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function ProdutoIcone({produto, tamanho = 40}) {
  return (
    <span
      className={`produto-icone produto-icone--${produto.id}`}
      style={{width: tamanho, height: tamanho}}
    >
      <img src={useBaseUrl(produto.icone)} alt="" data-nozoom />
    </span>
  );
}
