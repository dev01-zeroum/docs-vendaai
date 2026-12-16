---
title: 'Consultas'
description: 'Consultas do VendaAI: títulos, pedidos do ERP, comissões, tickets e as outras consultas que a empresa pode usar.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Consultas"
  resumo="Títulos, pedidos do ERP, comissões e outras consultas.">

Em **Consultas** você vê informações que vêm do **ERP da empresa**, como títulos, pedidos e comissões, sem precisar abrir o ERP.

</ManualHeader>

:::info As consultas do seu menu
Cada empresa escolhe quais consultas usa, e cada perfil vê só as que pode abrir. Por isso o seu menu pode ter menos itens do que esta página.
:::

![Menu Consultas com Títulos, Pedidos ERP, Tickets e Comissões](/img/manual/consultas/menu.jpg)

## Como toda consulta funciona

<ListaCard>

1. Escolha os filtros do topo: normalmente o **cliente** (ou o vendedor) e o **Intervalo de datas**.
2. Clique em **Pesquisar**.
3. Veja o resultado na tabela abaixo dos filtros.

</ListaCard>

A consulta busca os dados no ERP na hora em que você pesquisa. Se o ERP estiver fora do ar, a tabela volta vazia ou com aviso de erro.

## Títulos

![Consulta de Títulos em Aberto, com os filtros de status, cliente e datas](/img/manual/consultas/titulos.jpg)

Os títulos a receber dos clientes. Filtre pelo **Status** (por exemplo, em aberto ou pago), pelo **cliente** e pelo **Intervalo de datas**. A tabela mostra a nota, a parcela, o pedido, o vencimento, a data da baixa, o valor e o saldo de cada título.

## Pedidos ERP

![Consulta de Pedidos ERP, com os filtros de cliente e datas](/img/manual/consultas/pedidos-erp.jpg)

Os pedidos que estão no ERP, inclusive os que não nasceram no VendaAI. A tabela mostra o pedido no ERP, o cliente, o vendedor, a condição de pagamento, a tabela de preço, a transportadora e a comissão.

## Comissões

![Consulta de Comissões, com o vendedor, as datas e os totais](/img/manual/consultas/comissoes.jpg)

Escolha o **vendedor** e o período. Os cards mostram o **Valor total de vendas**, o **Total de comissão** e os **Clientes**. A tabela mostra cada título com a emissão, o vencimento, o valor e a comissão.

## As outras consultas

<ListaCard
  items={[
    { titulo: 'Tickets', desc: 'As ocorrências que os vendedores abrem sobre pedidos e clientes, com o status e o tipo de cada uma.' },
    { titulo: 'Pedidos em andamento', desc: 'Os itens dos pedidos que ainda não foram faturados por completo no ERP, com a quantidade faturada, a quantidade a faturar e as datas previstas.' },
    { titulo: 'Extrato do saldo flex', desc: 'Quanto do saldo flex do vendedor foi usado em cada item de pedido.' },
    { titulo: 'Premiações', desc: 'Os prêmios dos vendedores nos planos de premiação da empresa.' },
    { titulo: 'Poder de Terceiros', desc: 'O estoque da empresa que está com terceiros, como em consignação.' },
    { titulo: 'Divergência de estoque', desc: 'As diferenças de estoque registradas por produto, com o lote, a validade e quem registrou.' },
    { titulo: 'Pesquisa de satisfação', desc: 'As respostas dos clientes às pesquisas enviadas depois do pedido. Pode ser exportada para o Excel.' },
    { titulo: 'Pendências de integração', desc: 'Os registros do ERP que ainda não chegaram ao VendaAI.' },
  ]}
/>

## Dúvidas frequentes

<ListaCard
  items={[
    { titulo: 'A consulta voltou vazia.', desc: 'Confira o cliente e o Intervalo de datas. Os títulos e pedidos de outros vendedores só aparecem se o seu perfil permitir.' },
    { titulo: 'O valor é diferente do ERP.', desc: 'A consulta mostra o que o ERP devolve. Se houver diferença, ela está no ERP ou no período escolhido.' },
    { titulo: 'Não vejo uma consulta no menu.', desc: 'A empresa não usa essa consulta ou o seu perfil não tem permissão. Fale com o administrador.' },
  ]}
/>
