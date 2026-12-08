---
title: 'Dashboard e quadros'
description: 'Os números do atendimento no dashboard e os quadros de projeto para o trabalho que não cabe numa resposta.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Dashboard e quadros"
  resumo="Os números da equipe e os quadros de projeto.">

O **dashboard** mostra volume, prazo e produtividade. Os **quadros** organizam o trabalho que vai além de uma resposta.

</ManualHeader>

## Dashboard

Menu da esquerda > **Dashboard**.

![Dashboard, aba Clientes](/img/zumdesk/dashboard.jpg)

<ListaCard>

1. **Abas**: Clientes (quem abre e sobre o quê), Atendimentos (volume, SLA, horas) e Gestão de atendimentos (quadros).
2. **Filtros**: empresa, atendente e período.
3. **Produtividade**: horas, finalizados e SLA de cada atendente.

</ListaCard>

### De quem são os números?

Do campo **Atendentes que acompanha**, no cadastro de quem está olhando ([Pessoas e departamentos](./pessoas-e-departamentos)). Em branco, todos. Preenchido, só as pessoas escolhidas. É assim que um gestor vê só a equipe dele.

:::info Horas no dashboard

As horas só aparecem se o atendente preencher o **tempo** ao responder o chamado.

:::

## Quadros de atendimento

Os quadros organizam o trabalho **interno** da equipe: o que uma área pede para outra resolver. O caso típico é o suporte N1 pedindo um ajuste ao N2. O cliente não vê os quadros nem os cards.

Ficam em **Projetos**, no menu da esquerda. Cada quadro (funil) tem uma coluna por etapa, como BackLog, Análise N2 e Em desenvolvimento, e cada card é um pedido.

![Quadro de projetos em Kanban](/img/zumdesk/quadro-projetos.jpg)

### De onde vêm os cards

- **De um chamado**: no chamado, **Criar card**. O card nasce ligado a ele, com assunto, descrição e prioridade copiados. Veja [Pedir ajuda a outra área](./atender#pedir-ajuda-a-outra-área-da-equipe).
- **Direto no quadro**: **+ Adicionar card** na coluna, para trabalho interno sem chamado.

### Trabalhar no card

<ListaCard>

1. Arraste o card de uma coluna para outra conforme o trabalho anda.
2. **Responsável** é quem faz; **Participantes** acompanham.
3. Comente no card. Se ele tiver chamado vinculado, marque para replicar o comentário no chamado como nota interna.

</ListaCard>

### Quem vê cada quadro

| Quadro          | Quem vê                                           |
| --------------- | ------------------------------------------------- |
| **Sem membros** | Aberto para toda a equipe e no dashboard de todos |
| **Com membros** | Só os membros                                     |

Para adicionar membros, clique no **+** no topo do quadro. Para esconder um quadro de quem não é da área, deixe como membros só as pessoas daquela área.
