---
title: 'Atender chamados'
description: 'O dia a dia da equipe no Zumdesk: a fila, responder, encaminhar, finalizar, pedir ajuda a outra área pelos quadros e o dashboard.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Atender chamados"
  resumo="A fila do dia, a conversa, os cards para outra área e os números da equipe.">

O atendente trabalha a partir da fila dos seus departamentos: assume o chamado, conversa com o solicitante e finaliza.

</ManualHeader>

## A lista de atendimentos

Menu da esquerda > **Atendimentos**. Comece o dia na aba **Meus departamentos**: é a sua fila.

| Aba                    | O que mostra                                    |
| ---------------------- | ----------------------------------------------- |
| **Todos**              | Todos os chamados (só quem tem a permissão)     |
| **Meus departamentos** | A fila dos departamentos da pessoa              |
| **Meus chamados**      | Os que a pessoa abriu, atende ou participa      |
| **Finalizado**         | Os encerrados                                   |

![Lista de atendimentos](/img/zumdesk/lista-atendimentos.jpg)

- Coluna **SLA**: quanto falta para o prazo. Amarelo é perto de vencer; vermelho, estourado.
- Etiqueta **No assistente**: o solicitante ainda está respondendo as perguntas. Espere terminar.

Chamado novo avisa, pelo sino e por e-mail, a equipe ativa do departamento do chamado.

## Atender um chamado

Em **Ações > Acessar**, o chamado abre com o histórico, a conversa e, ao lado, o solicitante, os detalhes e os anexos. O botão **SLA**, no topo, mostra cada prazo e quanto falta.

![Chamado aberto: histórico, conversa e detalhes](/img/zumdesk/chamado-detalhe.jpg)

<ListaCard>

1. **Iniciar atendimento**: o chamado passa a ser seu.
2. Escolha **Responder** (o solicitante vê) ou **Nota interna** (só a equipe vê).
3. Use uma **resposta padrão**, se houver. Troque à mão o que estiver em `{MAIÚSCULAS}` e não for tag.
4. Ajuste o **status** junto com a resposta (o padrão é **Manter status atual**), por exemplo para o status que indica que a equipe espera o solicitante.
5. Informe o **tempo** gasto (h / m). Ele vai para o dashboard.
6. Se o assunto for de outra equipe, use **Encaminhar para** e escolha o departamento. O chamado volta para a fila do novo departamento, sem atendente, e passa a seguir o SLA de lá.
7. Clique em **Enviar**.

</ListaCard>

**Encaminhar para** só aparece se estiver ligado em Configurações > aba **Chamados**.

## Finalizar

Clique em **Finalizar chamado**, no topo, e informe o motivo e o ajuste realizado. O solicitante recebe a avaliação. Depois de finalizado, o solicitante não manda mais mensagens: se o problema voltar, ele abre um novo atendimento citando o número do anterior.

## Pedir ajuda a outra área

Às vezes quem atende não resolve sozinho: o pós-venda precisa que a logística acione a transportadora, ou o financeiro precisa reemitir um boleto. Para isso existe o **card**, um pedido interno ligado ao chamado, que o cliente não vê.

<ListaCard>

1. No chamado, clique em **Criar card**, no topo. O card já vem com o assunto, a descrição, a prioridade e o número do chamado.
2. Escolha o **Funil** (o quadro da área, ex.: Pós-venda e logística) e a **Etapa** (a coluna onde o card entra).
3. Em **Responsável**, escolha quem vai fazer. Precisa ser membro do quadro, se ele for restrito.
4. Ajuste a descrição com o que a outra área precisa saber e clique em **Salvar**.

</ListaCard>

Enquanto o card anda, mude o chamado para o status que a sua empresa usa para "aguardando outra área", para o cliente saber. Cada comentário do card pode ir para o chamado como nota interna (**Replicar no chamado #... como nota interna**): quem atende acompanha tudo de dentro do chamado. Quando o card terminar, responda o cliente e finalize o chamado.

## Quadros

Os quadros ficam em **Projetos**, no menu da esquerda. Cada quadro (funil) tem uma coluna por etapa, como A fazer, Em análise e Aguardando fornecedor, e cada card é um pedido. Além dos cards vindos de chamados, dá para criar um card direto na coluna, para trabalho interno sem chamado.

![Quadro de projetos em Kanban](/img/zumdesk/quadro-projetos.jpg)

- Arraste o card de uma coluna para outra conforme o trabalho anda.
- **Responsável** é quem faz; **Participantes** acompanham.
- Quem vê o quadro: com membros, só o administrador do quadro e os membros. Sem membros, o administrador escolhe entre **Aberto a todos** e **Restrito**. Para esconder um quadro de quem não é da área, adicione como membros só as pessoas daquela área.

## Dashboard

Menu da esquerda > **Dashboard**.

![Dashboard, aba Clientes](/img/zumdesk/dashboard.jpg)

- **Abas**: Clientes (quem abre e sobre o quê), Atendimentos (volume, SLA, horas) e Projetos (quadros).
- **Filtros**: empresa, atendente e período.
- **Produtividade**: horas, finalizados e SLA de cada atendente. As horas só aparecem se o atendente preencher o **tempo** ao responder.

Os números são das pessoas em **Atendentes que acompanha**, no cadastro de quem está olhando ([Cadastros](./cadastros#dar-permissão-a-uma-pessoa)). Em branco, todos. É assim que um gestor vê só a equipe dele.
