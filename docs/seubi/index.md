---
title: 'Sobre o SeuBI'
description: 'Visão geral do SeuBI: de onde vêm os números, quem vê o quê e por onde começar.'
hide_title: true
---

import ProdutoSobre from '@site/src/components/produtos/ProdutoSobre';
import LinksGrid from '@site/src/components/shared/LinksGrid';

<ProdutoSobre
  produto="seubi"
  titulo="Sobre o SeuBI"
  resumo="Painéis de indicadores com os dados do ERP e do VendaAI."
  destaques={[
    {icon: 'chart', titulo: 'Painéis prontos', desc: 'Os indicadores da empresa em painéis, no navegador e no celular.'},
    {icon: 'chat', titulo: 'Pergunte à IA', desc: 'Faça perguntas sobre o painel aberto e receba a resposta em segundos.'},
    {icon: 'calendar', titulo: 'No seu WhatsApp', desc: 'Receba o painel nos dias e horários que escolher.'},
    {icon: 'sliders', titulo: 'Do seu jeito', desc: 'Monte a sua versão de um painel sem mexer no oficial.'},
  ]}>

**SeuBI** é o portal de Business Intelligence da ZEROUM: reúne os **painéis de indicadores** da empresa, montados a partir dos dados do ERP e do VendaAI, para consultar no navegador ou no celular.

</ProdutoSobre>

## De onde vêm os números

Os dados do ERP e do VendaAI são copiados ao longo do dia para um banco só de BI, já com as regras de cada indicador (o que conta como venda, qual data vale, quais valores entram). O painel lê esse banco **toda vez que é aberto**.

- Não existe "atualizar o conjunto de dados": abriu, está atualizado.
- Um pedido novo aparece depois da próxima carga, em alguns minutos.
- Número diferente de outro relatório? Quase sempre é uma regra (data, status, impostos). Fale com o suporte informando o painel, o período e o número que esperava.

## Quem vê o quê

Três cadastros decidem o que cada pessoa vê e faz:

| O quê                   | Decide                                                                    | Onde se cadastra                                         |
| ----------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------- |
| **Código**              | **Quais linhas** dos painéis ela vê (ex.: o vendedor, só a carteira dele) | Administração > Usuários > Editar > aba **Autorizações** |
| **Autorizações**        | **O que ela pode fazer** no portal (customizar, agendar, usar a IA)       | Administração > **Autorizações**                         |
| **Acesso** do relatório | **Quais painéis** aparecem para ela                                       | Registros > Relatórios > Editar > aba **Acesso**         |

Veja [Relatórios e acesso](./relatorios-e-acesso).

:::warning Painel abrindo vazio?

Quase sempre é o **Código** do usuário: em branco ou digitado errado. Confira em Administração > Usuários.

:::

<LinksGrid
  eyebrow="Por onde começar"
  titulo="Escolha o seu caminho"
  lead="Cada guia é independente: leia só o que for do seu papel."
  items={[
    {
      icon: 'chart',
      titulo: 'Vou consultar os painéis',
      desc: 'Período, filtros, exportar e a sua versão de um painel.',
      href: '/seubi/paineis',
    },
    {
      icon: 'chat',
      titulo: 'IA e WhatsApp',
      desc: 'Perguntar à IA e receber o painel no WhatsApp.',
      href: '/seubi/ia-e-whatsapp',
    },
    {
      icon: 'gear',
      titulo: 'Sou administrador',
      desc: 'Criar relatório, menus, usuários, perfis e quem vê cada painel.',
      href: '/seubi/relatorios-e-acesso',
    },
    {
      icon: 'layers',
      titulo: 'Vou montar painéis',
      desc: 'O SeuBI Studio: criar e editar painéis, fontes e campos calculados.',
      href: '/seubi/studio',
    },
  ]}
/>
