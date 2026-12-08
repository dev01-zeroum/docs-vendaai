---
title: 'Setores e assuntos'
description: 'Tipos de atendimento (setores) e tipos de problema (assuntos): o que o solicitante escolhe e para qual fila o chamado vai.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Setores e assuntos"
  resumo="O que o solicitante escolhe e para qual equipe o chamado vai.">

O solicitante escolhe primeiro o **setor** (tipo de atendimento) e depois o **assunto** (tipo de problema). É o assunto que decide a fila.

</ManualHeader>

## Tipos de atendimento (o setor)

Registros > Atendimento > **Tipos de atendimento**.

![Tipos de atendimento com fluxo Formulário](/img/zumdesk/tipos-de-atendimento.jpg)

<ListaCard>

1. **Nome**: o texto do botão. A descrição aparece embaixo dele.
2. **Fluxo**: **Formulário** faz o assistente conversar antes; é o que habilita as [perguntas do assistente](./formularios).
3. **Departamento**: fila reserva, usada só para assuntos sem departamento próprio.
4. **Vale para**: quem vê o setor. Em branco, todos os clientes.
5. **Está ativo**: desligado, some do **Novo atendimento**.

</ListaCard>

## Tipos de problema (o assunto)

Registros > Atendimento > **Tipos de problema**.

![Lista de tipos de problema com departamento e setor](/img/zumdesk/tipos-de-problema.jpg)

<ListaCard>

1. **Nome**: o que o solicitante vê.
2. **Descrição**: texto livre embaixo do nome. Um bom uso é informar o prazo, como "Prazo de resposta: até 1 dia útil".
3. **Departamento**: a fila que recebe o chamado.
4. **Prioridade padrão**: o chamado já nasce com ela.
5. **Tipo de atendimento**: em qual setor o assunto aparece.
6. **Instruções**: orientações opcionais para o solicitante.

</ListaCard>

![Edição de um tipo de problema](/img/zumdesk/tipo-de-problema-editar.jpg)

:::warning Chamado caindo na fila errada?

Quase sempre é o **departamento do tipo de problema**. Confira o cadastro do assunto.

:::

## Exemplo completo: um assunto novo

O Financeiro quer um assunto novo, "Cancelamento de boleto". Faça nesta ordem:

<ListaCard>

1. **Equipe**: o departamento já existe? Pule. É novo? Crie e coloque as pessoas ([Pessoas e departamentos](./pessoas-e-departamentos)).
2. **Assunto**: Tipos de problema > **Criar**, com nome, descrição com o prazo, departamento Financeiro e tipo de atendimento Financeiro.
3. **Perguntas** (opcional): Formulários > **Novo**, para Financeiro + Cancelamento de boleto ([Formulários do assistente](./formularios)).
4. **Prazo** (opcional): SLA > **Novo**, se o prazo for diferente do que já vale para o setor ([SLA](./sla)).
5. **Teste**: entre com um usuário cliente de teste e abra um atendimento. Depois, apague o chamado de teste.

</ListaCard>

Sem formulário, o chamado vai direto para a equipe. Sem SLA próprio, vale o SLA do setor, se houver.

:::tip Desligue em vez de apagar

Para tirar um assunto: Tipos de problema > **Editar** > desligue **Está ativo**. Ele some para o solicitante, mas o histórico continua.

:::

## O assunto não aparece para o solicitante?

Confira se o tipo de problema está **ativo** e com o **tipo de atendimento** preenchido, e se esse setor também está ativo e vale para aquele cliente.
