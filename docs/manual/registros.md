---
title: 'Registros'
description: 'Registros do VendaAI: os cadastros que o sistema usa, de produtos e preços a status de pedido e vendedores, e onde fica cada um.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Registros"
  resumo="Os cadastros que o VendaAI usa e onde fica cada um.">

Em **Registros** ficam os cadastros que o VendaAI usa nas vendas: produtos, preços, condições de pagamento, status de pedido, vendedores e outros. Muitos desses cadastros vêm do ERP e são atualizados por ele.

</ManualHeader>

## Onde fica cada cadastro

![Menu Registros aberto, com os grupos de cadastros](/img/manual/registros/menu.jpg)

| Grupo | O que tem dentro |
| --- | --- |
| **Empresas** e **Filiais** | As empresas e as filiais em que se vende. |
| **Clientes** | Contatos, cargos, centros de custo, grupos, regiões, segmentos e tipos de cliente. |
| **Campanhas** | As campanhas de desconto. |
| **CRM** | Funis de venda, canais de contato, tipos de tarefas e motivos de perda do negócio. Veja [Negócios e Atividades](/manual/negocios). |
| **Endereços** | Cidades, estados, países e alíquotas por estado. |
| **Envios** | Transportadoras e tipos de envio. |
| **Pedidos** | Regras de negócio, tipos de transação, **status do pedido** e motivos de perda. O status do pedido define o que conta no [Dashboard](/manual/dashboard). |
| **Tickets** | Tipos e status de ticket. |
| **Produtos** | Produtos, kits, variações, tabelas de preço e as regras delas, estoques, unidades, grupos, marcas, categorias e opcionais. |
| **Pagamentos** | Condições e métodos de pagamento. |
| **Vendedores** | Os vendedores da empresa. |
| **Etiquetas** | As etiquetas usadas em negócios e clientes. |
| **Relatórios** | Os relatórios que a empresa publica no Dashboard. |

Alguns grupos aparecem só quando a empresa usa o recurso, como **Metas**, **Premiações**, **Marketplaces**, **Concorrentes**, **Fornecedores**, **Finanças** e **Roteirização**.

## Como todo cadastro funciona

Todos os cadastros seguem o mesmo padrão: uma lista com busca, o botão **Ações** em cada linha (**Editar** e **Deletar**) e o botão **Criar** no canto superior direito. Veja o exemplo de **Empresas**:

![Janela Criar nova empresa, com Nome, Código e Está ativo](/img/manual/registros/criar.jpg)

<ListaCard>

1. Abra o cadastro no menu **Registros**.
2. Clique no botão **Criar** do canto superior direito (ex.: **Criar nova empresa**).
3. Preencha os campos. O **Código** é o mesmo do ERP, quando o cadastro vem de lá.
4. Deixe **Está ativo** marcado para o cadastro aparecer nas telas de venda.
5. Clique em **Salvar**.

</ListaCard>

## Dúvidas frequentes

<ListaCard
  items={[
    { titulo: 'Mudei um cadastro e ele voltou ao que era.', desc: 'O cadastro vem do ERP, que atualiza o VendaAI de tempos em tempos. Mude no ERP.' },
    { titulo: 'Um produto ou uma condição não aparece no pedido.', desc: 'Confira se o cadastro está ativo e se está liberado para a empresa, a filial e a tabela de preço do pedido.' },
    { titulo: 'Não vejo o menu Registros.', desc: 'Os cadastros ficam com quem administra o VendaAI na empresa. Peça a permissão, se precisar.' },
  ]}
/>
