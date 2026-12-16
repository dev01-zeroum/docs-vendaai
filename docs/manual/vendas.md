---
title: 'Vendas'
description: 'Vendas no VendaAI: a lista de pedidos, criar um pedido passo a passo, salvar como orçamento ou enviar, e as ações de cada pedido.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Vendas"
  resumo="Criar, acompanhar e exportar pedidos.">

Em **Vendas** ficam todos os pedidos e orçamentos. Daqui você cria um pedido, acompanha o status e exporta a lista para o Excel.

</ManualHeader>

## A lista de pedidos

![Lista de pedidos, com os filtros de empresa e status, a busca e a exportação](/img/manual/vendas/lista.jpg)

<ListaCard
  items={[
    { titulo: 'Empresa / Filial e Status', desc: 'Os dois filtros do topo. Marque um ou mais status para ver só esses pedidos.' },
    { titulo: 'Pesquisar', desc: 'Busque pelo código do pedido, pelo cliente ou pelo vendedor.' },
    { titulo: 'Filtros', desc: 'Mais filtros: nota fiscal, cliente, vendedor, tabela de preço, condição de pagamento, produto e datas.' },
    { titulo: 'Exportar para o Excel', desc: 'Baixa os pedidos da lista, com os filtros aplicados. O manual do Dashboard explica cada coluna e como conferir os números.' },
    { titulo: 'Preço Total', desc: 'O valor do pedido com impostos.' },
  ]}
/>

O botão **Ações** de cada pedido tem estas opções:

![Menu Ações do pedido](/img/manual/vendas/acoes.jpg)

<ListaCard
  items={[
    { titulo: 'Visualizar e Editar', desc: 'Abrem o pedido. Editar só aparece enquanto o status do pedido permite mudança.' },
    { titulo: 'Copiar venda', desc: 'Cria um pedido novo com o mesmo cliente e os mesmos itens.' },
    { titulo: 'Orçamento Perdido', desc: 'Encerra um orçamento que não virou venda, com o motivo da perda.' },
    { titulo: 'Imprimir e Compartilhar', desc: 'Gera o PDF do pedido ou um link para enviar ao cliente.' },
    { titulo: 'Registrar Ticket', desc: 'Abre uma ocorrência sobre o pedido para a empresa.' },
  ]}
/>

## Criar um pedido

Clique em **Criar novo pedido**. Você também pode começar pelo [Catálogo](/manual/catalogo) e clicar em Abrir Pedido.

![Tela do pedido, com Cliente, Sobre o pedido, Sobre o Negócio, Produtos e Resumo](/img/manual/vendas/novo-pedido.jpg)

<ListaCard>

1. Em **Cliente**, busque o cliente pelo nome, CPF/CNPJ ou código. Se ele ainda não existir, use **Criar novo cliente** ou **Criar novo prospect**.
2. Em **Sobre o pedido**, confira o **Tipo de transação**, a **Condição de pagamento**, a **Tabela de preço**, o **Vendedor** e a **Data de Entrega**. Vários campos vêm preenchidos pelo cadastro do cliente.
3. Se o pedido nasceu de uma negociação, escolha o negócio em **Sobre o Negócio**.
4. Em **Produto(s)**, digite o código do produto ou clique em **Adicionar Produto(s)**. Informe a quantidade e, se puder, o desconto.
5. Clique em **Calcular Taxas** para ver os impostos e o **Total Geral** no **Resumo**.
6. Clique em **Salvar** ou em **Salvar e Enviar**.

</ListaCard>

<ListaCard
  titulo="Salvar ou Salvar e Enviar?"
  items={[
    { titulo: 'Salvar', desc: 'Guarda o pedido como orçamento. Ele continua no VendaAI e você pode mudar depois.' },
    { titulo: 'Salvar e Enviar', desc: 'Calcula os impostos, guarda e envia o pedido. Se o pedido passar das regras da empresa (desconto, margem, crédito), ele vai para a Análise de Pedidos. Se não, segue para o ERP.' },
  ]}
/>

No **Resumo**, **Total s/ Taxas** é o valor sem impostos e **Total Geral** é o valor com impostos. O [manual do Dashboard](/manual/dashboard) explica qual valor cada número usa.

## Dúvidas frequentes

<ListaCard
  items={[
    { titulo: 'Não aparece o botão Salvar e Enviar.', desc: 'O botão depende da sua permissão e da configuração da empresa. Ele também não aparece para pedidos de prospects: cadastre o prospect como cliente primeiro.' },
    { titulo: 'O pedido foi para a Análise de Pedidos.', desc: 'Ele passou de alguma regra da empresa, como desconto ou crédito. Quem aprova vê o pedido na Análise de Pedidos. Depois da aprovação, o pedido segue.' },
    { titulo: 'Não consigo editar o pedido.', desc: 'Depois de enviado ao ERP, a edição depende do status. Se precisar mudar, fale com quem administra os pedidos na empresa.' },
  ]}
/>
