---
title: 'Catálogo'
description: 'O Catálogo do VendaAI: escolher o cliente, ver preço e estoque, filtrar produtos e montar o carrinho que vira pedido.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Catálogo"
  resumo="Produtos com o preço do cliente e o carrinho que vira pedido.">

O **Catálogo** mostra os produtos com o **preço do cliente escolhido**. Os produtos que você põe no carrinho viram um pedido.

</ManualHeader>

## 1. Escolher o cliente

Ao abrir o Catálogo, escolha o cliente. O preço de cada produto depende da **tabela de preço** dele.

![Janela de escolha do cliente, com busca e o botão Selecionar](/img/manual/catalogo/escolher-cliente.jpg)

Busque pelo nome, CPF/CNPJ ou código e clique em **Selecionar**. Em **Buscar clientes**, escolha entre **Ativos**, **Inativos** ou **Ambos**.

## 2. Encontrar os produtos

![Catálogo com os filtros à esquerda e os produtos à direita](/img/manual/catalogo/catalogo.jpg)

<ListaCard
  items={[
    { titulo: 'Cliente e Tabela de preço', desc: 'O cliente escolhido e a tabela usada nos preços. Troque a tabela se o cliente tiver mais de uma.' },
    { titulo: 'Busca', desc: 'Procure pelo nome ou pelo código do produto.' },
    { titulo: 'Estoque', desc: 'Todos, só os Disponíveis ou só os Indisponíveis. O número do estoque aparece verde quando há saldo e vermelho quando está zerado.' },
    { titulo: 'Preço Máx., Categorias e Marcas', desc: 'Limite o preço e marque as categorias e marcas. Depois clique em Buscar.' },
    { titulo: 'Ordenação e visualização', desc: 'No canto superior direito, ordene (ex.: Nome A-Z) e troque entre lista e grade.' },
  ]}
/>

No cartão do produto, **UM** é a unidade de medida. Quando aparece um segundo valor (ex.: "UN | 12 UN"), o produto é vendido em múltiplos daquela quantidade.

## 3. Montar o carrinho e abrir o pedido

Clique em **Adicionar ao Carrinho**. Depois ajuste a quantidade com **−** e **+**, ou apague o item na lixeira. O número no ícone do carrinho mostra quantos itens ele tem.

![Carrinho de Compras com os itens, o preço total e o botão Abrir Pedido](/img/manual/catalogo/carrinho.jpg)

Clique no botão redondo do carrinho, no canto inferior direito, e depois em **Abrir Pedido**. O VendaAI abre a tela do pedido com o cliente e os itens já preenchidos. Para terminar, siga o [passo a passo de Vendas](/manual/vendas#criar-um-pedido).

## Dúvidas frequentes

<ListaCard
  items={[
    { titulo: 'O preço é diferente do que o cliente paga.', desc: 'O Catálogo mostra o preço da tabela, antes dos descontos, impostos e condições do pedido. O valor final aparece no pedido.' },
    { titulo: 'O produto não aparece.', desc: 'Confira os filtros de Estoque, Preço Máx., Categorias e Marcas, e se o produto está na tabela de preço do cliente.' },
    { titulo: 'Não consigo pôr quantidade quebrada.', desc: 'O produto é vendido em múltiplos. Use a quantidade da embalagem que aparece ao lado da unidade.' },
  ]}
/>
