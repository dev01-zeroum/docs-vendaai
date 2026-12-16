---
title: 'Análise de Pedidos'
description: 'Análise de Pedidos no VendaAI: por que um pedido fica bloqueado, quem aprova e como aprovar ou recusar.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Análise de Pedidos"
  resumo="Aprovar ou recusar os pedidos bloqueados.">

Quando um pedido passa de uma regra da empresa, como desconto, margem, preço mínimo ou crédito, ele **fica bloqueado** e não segue para o ERP. A **Análise de Pedidos** mostra esses pedidos para quem pode aprovar.

</ManualHeader>

## A lista de análises

Cada pessoa vê só os pedidos que esperam a **sua** aprovação.

![Lista da Análise de Pedidos, com o status da análise e o motivo do bloqueio](/img/manual/analise/lista.jpg)

<ListaCard
  items={[
    { titulo: 'Status', desc: 'A situação da análise: Aguardando Aprovação, Aprovado, Recusado, Cancelado ou Aprovação Concluída.' },
    { titulo: 'Motivo', desc: 'A regra que bloqueou o pedido, por exemplo Bloqueado Desconto, Bloqueado Crédito ou Múltiplos bloqueios.' },
    { titulo: 'Filtro ao lado da empresa', desc: 'Mostra só as análises de um status. "Todos" mostra todas.' },
  ]}
/>

![Menu Ações da análise](/img/manual/analise/acoes.jpg)

- **Analisar:** abre o pedido para aprovar ou recusar.
- **Status de bloqueio:** mostra cada regra que bloqueou o pedido e quem precisa aprovar.

## Aprovar ou recusar

Clique em **Ações > Analisar**. O aviso amarelo no topo confirma que o pedido está bloqueado e mostra o motivo.

![Pedido em análise: o aviso de bloqueio e os dados do cliente](/img/manual/analise/analisar-topo.jpg)

Antes de decidir, confira as abas do cliente: **Últimos pedidos**, **Títulos** e **Pedidos ERP**. Elas ajudam a avaliar o crédito e o histórico.

![Itens do pedido com a margem e as taxas, o resumo e os botões Recusar e Aprovar](/img/manual/analise/analisar-itens.jpg)

<ListaCard>

1. Confira os itens: o **Desconto**, a **Margem** de cada item e o **Resumo** do pedido.
2. Clique em **Aprovar** para liberar o pedido, ou em **Recusar** e informe o motivo.

</ListaCard>

<ListaCard
  titulo="O que acontece depois"
  items={[
    { titulo: 'Aprovado', desc: 'Quando todas as aprovações necessárias terminam, o pedido sai do bloqueio e segue para o ERP.' },
    { titulo: 'Recusado', desc: 'O pedido não segue para o ERP, e o motivo da recusa fica registrado na análise.' },
  ]}
/>

## Dúvidas frequentes

<ListaCard
  items={[
    { titulo: 'Aprovei e o pedido continua bloqueado.', desc: 'O pedido pode precisar de mais de uma aprovação, por exemplo do gerente e do financeiro. Veja em Ações > Status de bloqueio quem ainda falta.' },
    { titulo: 'Um pedido bloqueado não aparece para mim.', desc: 'A lista mostra só os pedidos que esperam a sua aprovação. As regras e os aprovadores são definidos pela empresa.' },
    { titulo: 'Onde o vendedor vê que o pedido está em análise?', desc: 'Em Vendas, pelo status do pedido. Quem aprova vê o pedido também na Página Inicial, no card Aguardando Aprovação.' },
  ]}
/>
