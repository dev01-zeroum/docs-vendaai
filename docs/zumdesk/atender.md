---
title: 'Atender chamados'
description: 'O dia a dia do atendente no Zumdesk: a fila, assumir, responder, encaminhar e finalizar.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Atender chamados"
  resumo="A fila do dia, a conversa e o fechamento.">

O atendente trabalha a partir da fila dos seus departamentos: assume o chamado, conversa com o solicitante e finaliza.

</ManualHeader>

## A lista de atendimentos

Menu da esquerda > **Atendimentos**. Comece o dia na aba **Meus departamentos**: é a sua fila.

| Aba                    | O que mostra                               |
| ---------------------- | ------------------------------------------ |
| **Todos**              | Todos os chamados abertos (admin)          |
| **Meus departamentos** | A fila dos departamentos da pessoa         |
| **Meus chamados**      | Os que a pessoa abriu, atende ou participa |
| **Finalizado**         | Os encerrados                              |

![Lista de atendimentos](/img/zumdesk/lista-atendimentos.jpg)

Na lista:

- **Cinza**: ninguém assumiu ainda. **Amarelo**: alguém está atendendo.
- Coluna **SLA**: quanto falta para o prazo. Amarelo é perto de vencer; vermelho, estourado.
- Etiqueta **No assistente**: o solicitante ainda está respondendo as perguntas. Espere terminar.

Chamado novo avisa, pelo sino e por e-mail, toda a equipe ativa do departamento do chamado.

## Atender um chamado

Em **Ações > Acessar**, o chamado abre com o histórico à esquerda, a conversa no meio e, à direita, o solicitante, os detalhes e os anexos. O botão **SLA**, no topo, mostra cada prazo e quanto falta.

![Chamado aberto: histórico, conversa e detalhes](/img/zumdesk/chamado-detalhe.jpg)

<ListaCard>

1. **Iniciar atendimento**: o chamado passa a ser seu.
2. Escolha **Responder** (o solicitante vê) ou **Nota interna** (só a equipe vê).
3. Use uma **resposta padrão** (menu **Respostas padrão**), se houver. Troque à mão o que estiver em `{MAIÚSCULAS}`.
4. Ajuste o **status** junto com a resposta (o padrão é **Manter status atual**), por exemplo **Aguardando Solicitante**.
5. Informe o **tempo** gasto (h / m). Ele vai para o dashboard.
6. Se o assunto for de outra equipe, use **Encaminhar para** e escolha o departamento.
7. Clique em **Enviar**.

</ListaCard>

## Finalizar

Clique em **Finalizar chamado**, no topo, e informe o motivo. O solicitante recebe a avaliação.

:::warning Finalizado é só para consulta

Depois de finalizado, o chamado não recebe mais mensagens. Se o problema voltar, o solicitante abre um novo atendimento citando o número do anterior.

:::

## Pedir ajuda a outra área da equipe

Às vezes quem atende não consegue resolver sozinho. Por exemplo, o suporte N1 precisa que alguém do N2 faça um ajuste, ou o desenvolvimento precisa corrigir algo. Para isso existe o **card**: um pedido interno, ligado ao chamado, que o cliente não vê.

<ListaCard>

1. No chamado, clique em **Criar card**, no topo.
2. O card já vem com o assunto, a descrição e a prioridade do chamado, e com o número dele em **Chamado vinculado**.
3. Escolha o **Funil** (o quadro da área, ex.: N2) e a **Etapa** (a coluna onde o card entra).
4. Em **Responsável**, escolha quem vai fazer. Quem você escolher entra como participante.
5. Ajuste a descrição com o que a outra área precisa saber e clique em **Salvar**.

</ListaCard>

Enquanto o card anda, mude o chamado para **Aguardando terceiros**, para o cliente saber que está em outra área.

Quem pegou o card comenta nele. Cada comentário pode ser marcado para ir ao chamado como **nota interna** (**Replicar no chamado #... como nota interna**): assim quem atende acompanha tudo de dentro do chamado, sem o cliente ver. Quando o card terminar, responda o cliente e finalize o chamado.

Veja como funcionam os quadros em [Dashboard e quadros](./dashboard-e-quadros#quadros-de-atendimento).
