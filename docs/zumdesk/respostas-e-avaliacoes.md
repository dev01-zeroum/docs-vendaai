---
title: 'Respostas padrão e avaliações'
description: 'Textos prontos com tags para a equipe e a pesquisa de avaliação que o solicitante responde no final.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Respostas padrão e avaliações"
  resumo="Os textos prontos da equipe e a pesquisa do final do atendimento.">

**Respostas padrão** poupam digitação e deixam a comunicação uniforme. A **avaliação** mede a satisfação de quem foi atendido.

</ManualHeader>

## Respostas padrão

Registros > Chamados > **Respostas padrão** > **Criar resposta padrão** (ou **Ações > Editar**).

![Respostas padrão numeradas por etapa](/img/zumdesk/respostas-padrao-lista.jpg)

<ListaCard>

1. **Descrição**: comece pela etapa, para ordenar a lista. Ex.: 1 início, 2 aguardando, 3 andamento, 4 validação, 5 finalização.
2. **Departamento / Tipo de problema**: onde a resposta aparece. Em branco, em todos os chamados.
3. **Mensagem**: o texto pronto.
4. **Tags**: clique para inserir. Elas viram o dado do chamado sozinhas.

</ListaCard>

| Tag               | Vira                                |
| ----------------- | ----------------------------------- |
| `{PRIMEIRO_NOME}` | O primeiro nome do solicitante      |
| `{CODIGO}`        | O número do chamado                 |
| `{EMPRESA}`       | A empresa do solicitante, se houver |

A lista completa aparece em **Exibir tags**, na própria tela. Há também `{ASSUNTO}`, `{DEPARTAMENTO}`, `{TIPO_PROBLEMA}` e `{PRIORIDADE}`, entre outras.

![Resposta padrão com tags](/img/zumdesk/resposta-padrao-editar.jpg)

:::warning Tag ou texto para trocar?

`{PRIMEIRO_NOME}` é tag: troca sozinha. Já um texto como `{DESCREVER O PRAZO}` não é tag: é um lembrete para o atendente trocar à mão antes de enviar.

:::

## Avaliações

Registros > Atendimento > **Avaliações de atendimento**. São as perguntas extras da avaliação que o solicitante responde quando o chamado é finalizado.

![Avaliações de atendimento](/img/zumdesk/avaliacoes.jpg)

<ListaCard>

1. **Nova avaliação**: escolha o departamento e/ou o assunto e monte as perguntas.
2. **Departamento**: em qual fila ela vale.
3. **Respostas**: quantas já foram respondidas.

</ListaCard>

### Qual pesquisa aparece

A mais específica para o chamado:

1. Departamento + assunto.
2. Só o assunto.
3. Só o departamento.
4. A geral.

Para uma pesquisa parar de aparecer: **Editar** > desligue **Está ativo**.
