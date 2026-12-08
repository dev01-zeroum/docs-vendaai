---
title: 'SLA'
description: 'Como criar um SLA no Zumdesk: horário que conta, feriados, metas e prazo por prioridade.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="SLA"
  resumo="O prazo de cada atendimento: horário que conta, metas e prioridades.">

O **SLA** define em quanto tempo a equipe responde e resolve. Tudo é configurável: horário, dias, feriados, em quais status o relógio corre, as metas e o prazo de cada prioridade. Pode haver um SLA para cada assunto.

</ManualHeader>

## A lista de SLAs

Registros > **SLA**. A lista mostra onde cada SLA vale, o horário que conta e as metas. Os feriados ficam na aba **Feriados**, ao lado.

![Lista de SLAs com horário que conta e metas](/img/zumdesk/sla-lista.jpg)

## Criar um SLA

**Novo SLA** abre o editor. À direita, a **Simulação** mostra quando cada meta venceria para um chamado aberto na data e prioridade escolhidas.

### 1. Onde vale

<ListaCard>

1. **Vale para**: **Chamados** (ou Projetos).
2. **Tipo de atendimento**, **Tipo de problema**, **Departamento** e **Empresa**: preencha só o que restringe o SLA. Tudo em **Qualquer um** vale para todos os chamados.

</ListaCard>

![Editor de SLA: onde vale e simulação](/img/zumdesk/sla-onde-vale.jpg)

### 2. Identificação

**Nome**, a chave **Está ativo** e uma **Anotação interna** opcional, que só a equipe vê.

### 3. Horário que conta

O relógio só anda nesses horários. Fora deles (noite, fim de semana, feriado), o prazo fica parado.

<ListaCard>

1. Escolha **Expediente** ou **24 horas, todos os dias**.
2. Ligue os dias e ajuste as horas. **+ Faixa** adiciona mais um intervalo no dia (ex.: 08:00–12:00 e 13:00–18:00).
3. **Copiar para seg a sex** repete a segunda-feira nos outros dias úteis.
4. Em seguida, defina a partir de quanto do prazo o SLA fica **amarelo** (perto de vencer) na lista.

</ListaCard>

![Horário que conta, com duas faixas por dia](/img/zumdesk/sla-horario.jpg)

### 4. Metas

Cada **meta** mede um tempo do chamado e tem um prazo para cada prioridade. A lista de chamados mostra a meta mais perto de vencer.

<ListaCard>

1. **Usar modelo**: preenche as metas de uma vez (ex.: **SLA padrão**). Depois ajuste.
2. **Nome da meta** e a chave **Aparece na lista**.
3. **O que mede**: **Primeira resposta**, **Solução**, **Tempo de análise** ou **Outros**.
4. **Vale para status**: o relógio só corre nesses status. Em branco, conta em todos.
5. **Prazo por prioridade**: Urgente, Alta, Normal e Baixa, em horas do horário que conta. **Mesmo prazo para todas** copia o valor.

</ListaCard>

![Meta de primeira resposta com prazo por prioridade](/img/zumdesk/sla-metas.jpg)

:::tip Horas, minutos e dias

- Use decimais para minutos: `1,5` = 1h30.
- Prioridade em branco = essa prioridade não tem a meta.
- Com expediente de 9 horas por dia: 4 horas úteis = `4`, 1 dia útil = `9`, 2 dias úteis = `18`.

:::

A **Primeira resposta** conta da abertura até a primeira resposta da equipe: nota interna não conta. No SAC, ela começa quando o solicitante sai do assistente.

Por fim, **Salvar**. Para sair sem gravar, **Cancelar**.

## Pausar o prazo

Quem decide se o prazo pausa é o campo **Vale para status** de cada meta. Um uso comum é contar só em **Aguardando Atendimento** e **Em Atendimento**: assim o relógio para enquanto a equipe espera o solicitante (**Aguardando Solicitante**) ou outra área (**Aguardando terceiros**).

## Onde o prazo aparece

- Para o solicitante: na **descrição do assunto** e na **mensagem do formulário**, se vocês escreverem ali.
- Para a equipe: na coluna **SLA** da lista e no botão **SLA** dentro do chamado.

:::warning Mudou o prazo?

Mude também a descrição do [assunto](./assuntos) e a mensagem do [formulário](./formularios), que mostram o prazo ao solicitante.

:::

## Qual SLA vale

Quando mais de um SLA serve para o mesmo chamado, vale o que tem **mais condições preenchidas**. No empate, vence a condição mais forte, nesta ordem: **Empresa**, **Tipo de problema**, **Departamento** e **Tipo de atendimento**.

- Um cliente com contrato especial ganha prazo próprio com um SLA que tenha a [empresa](./pessoas-e-departamentos#empresas-agrupar-clientes) dele em **Onde vale**.
- Chamado sem nenhum SLA fica **sem prazo**.
- Chamado finalizado guarda o SLA que valia no encerramento.
