---
title: 'Dashboard'
description: 'O Dashboard do VendaAI: o que cada número traz quando você filtra um período, onde configurar os status e como conferir os números no Excel.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Dashboard"
  resumo="O que cada número traz e como conferir no Excel.">

O **Dashboard** tem duas abas com números de vendas: **Dashboard** e **Estatística Gerais**. Abaixo de cada print está o que cada número soma quando você filtra um período.

</ManualHeader>

:::tip Antes de comparar números
As duas abas abrem filtradas pelo **seu vendedor principal**. Para ver a empresa inteira, limpe o campo de vendedor no canto direito.
:::

## Aba Dashboard

![Aba Dashboard: filtros e os quatro indicadores](/img/manual/dashboard/dashboard-indicadores.jpg)

| Número | Quando você filtra um período, ele soma… | Valor |
| --- | --- | --- |
| **Total de Pedidos** | os pedidos **criados** no período, com status que conta como Pedido | Sem impostos |
| **Total de Orçamentos** | os pedidos **criados** no período, com status que conta como Orçamento | Sem impostos |
| **Mix Médio de Produtos** | a média de itens por pedido, nos pedidos **criados** no período | — |
| **Novos clientes cadastrados** | os clientes cadastrados no VendaAI no período, incluindo prospects | — |

![Gráfico Resumo de Vendas](/img/manual/dashboard/dashboard-resumo-vendas.jpg)

- **Resumo de Vendas:** uma barra de orçamentos e uma de vendas por dia de **criação**. A soma das barras de vendas é o Total de Pedidos.

![Gráficos Vendas por Categorias e Estatísticas em Geral](/img/manual/dashboard/dashboard-categorias-status.jpg)

- **Vendas por Categorias:** a soma dos itens por categoria, nos pedidos **criados** no período, de **todos os status**, inclusive orçamentos e cancelados.
- **Estatísticas em Geral:** uma barra por status, com os pedidos **criados** no período. Clique numa barra para abrir a lista desses pedidos.

![Analise de Perdas e lista de Clientes](/img/manual/dashboard/dashboard-perdas-clientes.jpg)

- **Analise de Perdas:** os pedidos **criados** no período que têm motivo de perda, agrupados por motivo.
- **Clientes:** esta lista **não segue o filtro de período**. Inativos usa a data da última compra do cadastro do cliente, que vem do ERP.

## Aba Estatística Gerais

![Aba Estatística Gerais: A Faturar / Faturado, Orçamentos, Meta e Novos Clientes](/img/manual/dashboard/estatisticas-indicadores.jpg)

| Número | Quando você filtra um período, ele soma… | Valor |
| --- | --- | --- |
| **A Faturar** (1º valor do card) | os pedidos **criados** no período, com status que conta como A Faturar | Sem impostos |
| **Faturado** (2º valor do card) | os pedidos **faturados** no período, com status que conta como Pedido | Sem impostos |
| **Orçamentos** | os pedidos **criados** no período, com status que conta como Orçamento | **Com impostos** |
| **Meta** | o Faturado ÷ a meta cadastrada para **exatamente** o período do filtro. Clique no card para ver a meta por grupo de produto. | — |
| **Novos Clientes** | os clientes cadastrados no VendaAI no período, **sem** prospects | — |

Abaixo dos cards ficam o **Resumo de Vendas** e as **Vendas por Categorias**, iguais aos da aba Dashboard. As listas de **Clientes**, **Orçamentos**, **Tickets** e **Evolução de faturamento por cliente** não seguem o filtro de período.

![Evolução de faturamento por cliente](/img/manual/dashboard/estatisticas-evolucao.jpg)

- **Evolução de faturamento por cliente:** o valor médio por pedido de cada cliente, com impostos, nos 6 meses anteriores, no mês anterior e no mês atual.

## O que significa cada data e cada valor

<ListaCard
  items={[
    { titulo: 'Criado no período', desc: 'O pedido foi gravado no VendaAI dentro do período. Um pedido do app feito sem internet conta no dia em que chegou ao VendaAI. Um pedido importado do ERP conta no dia da importação.' },
    { titulo: 'Faturado no período', desc: 'A data de faturamento que o ERP enviou está dentro do período. Quando o ERP não envia essa data, vale o dia em que o pedido passou para um status que conta como Pedido.' },
    { titulo: 'Sem impostos (o mais perto do valor líquido da nota)', desc: 'Quantidade × preço dos itens, já com o desconto de cada item. Não soma IPI, ICMS nem frete. Também não abate o desconto geral do pedido nem o desconto da condição de pagamento.' },
    { titulo: 'Com impostos (o mais perto do total da nota)', desc: 'O valor dos itens + IPI + ICMS + frete, menos o desconto geral do pedido, com o acréscimo ou o desconto da condição de pagamento. É o valor da coluna Preço Total da lista de pedidos e do Excel.' },
  ]}
/>

## Onde configurar o que cada status conta

O Dashboard não lê o nome do status. Ele lê como cada status está configurado para contar. Abra **Registros > Pedidos > Status do pedido** e veja a coluna **Status Dashboard**.

![Lista de status do pedido, com a coluna Status Dashboard](/img/manual/dashboard/status-do-pedido-lista.jpg)

Para mudar um status, clique em **Ações > Editar**, abra a aba **Dashboard** e escolha uma opção em **Contabilizar como**.

![Janela Editar status, aba Dashboard, com as opções de Contabilizar como](/img/manual/dashboard/status-do-pedido-editar.jpg)

<ListaCard
  items={[
    { titulo: 'Pedido', desc: 'Conta como venda: Total de Pedidos, Faturado e Meta.' },
    { titulo: 'Orçamento', desc: 'Conta em Total de Orçamentos e em Orçamentos.' },
    { titulo: 'A Faturar', desc: 'Conta em A Faturar.' },
    { titulo: 'Nenhum, Perdido ou Canceled', desc: 'Não conta nos cards. O pedido aparece só nos gráficos.' },
  ]}
/>

O Dashboard lê o status **atual** do pedido. Quando o status muda, o pedido muda de card, inclusive em períodos passados.

## Conferir um número no Excel

Abra **Vendas**, filtre e clique em **Exportar para o Excel > Resumo da venda**. O Excel traz os mesmos pedidos que a lista mostra.

![Botão Exportar para o Excel e as opções de exportação](/img/manual/dashboard/pedidos-exportar.jpg)

![Filtros Avançados da lista de pedidos](/img/manual/dashboard/pedidos-filtros.jpg)

<ListaCard>

1. No campo **Status**, no topo da lista, marque os status que contam para o número (veja em Status do pedido).
2. Em **Filtros**, escolha o **mesmo vendedor** do Dashboard.
3. Preencha a **mesma data** que o número usa: Data de criação ou Data de Faturamento.
4. Exporte o **Resumo da venda** e some a coluna **Preço Total**.

</ListaCard>

| Para chegar em | Filtre por | A soma do Excel dá |
| --- | --- | --- |
| Orçamentos (Estatística Gerais) | Data de criação | **O mesmo valor** |
| Total de Pedidos, Total de Orçamentos ou A Faturar | Data de criação | O número **+ impostos** |
| Faturado | Data de Faturamento | O número **+ impostos** |

O Excel fica acima do Dashboard porque o Preço Total tem impostos. O Excel não traz o valor sem impostos nem a data de faturamento.

O filtro **Data de Faturamento** só aparece quando o administrador liga esse filtro em **Parâmetros do sistema** (menu do usuário), aba **Pedido**, campo **Filtros Avançados**.

## Por que dois números não batem

| Comparação | Motivo |
| --- | --- |
| Total de Pedidos × Faturado | Um soma pela data de **criação**, o outro pela data de **faturamento**. |
| Total de Orçamentos × Orçamentos | Os mesmos pedidos. Um soma **sem** impostos, o outro **com** impostos. |
| Dashboard × Excel | O Excel soma **com** impostos e traz todos os status e vendedores que você não filtrar. |
| VendaAI × ERP ou BI | O ERP também soma notas de pedidos que não passaram pelo VendaAI, fatura pedidos em partes e pode usar outro valor, como o total da nota. |

## Dúvidas frequentes

<ListaCard
  items={[
    {
      titulo: 'Onde vejo a venda líquida (sem impostos) de um dia?',
      desc: 'No Faturado, pela data de faturamento, ou no Total de Pedidos, pela data de criação. Limpe o vendedor para ver a empresa inteira.',
    },
    {
      titulo: 'E a venda bruta (com impostos)?',
      desc: 'Filtre a lista de pedidos pela data e pelos status, exporte o Resumo da venda e some a coluna Preço Total.',
    },
    {
      titulo: 'O Faturado do VendaAI é menor que o do ERP.',
      desc: 'Confira três pontos: o vendedor está limpo? Os pedidos do ERP passaram pelo VendaAI? O ERP envia a data de faturamento? Sem essa data, vale o dia em que o status mudou.',
    },
    {
      titulo: 'Um pedido feito à noite caiu no dia seguinte.',
      desc: 'O sistema separa os dias pelo horário UTC. Um pedido criado depois das 21h, no horário de Brasília, conta no dia seguinte.',
    },
    {
      titulo: 'Um pedido faturado em partes não bate com a nota.',
      desc: 'O VendaAI soma o pedido inteiro. Cada nota do ERP tem só a parte faturada.',
    },
  ]}
/>
