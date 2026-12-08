---
title: 'Formulários do assistente'
description: 'O que são os formulários do assistente do SAC, quando usar e como montar as perguntas, passo a passo.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Formulários do assistente"
  resumo="As perguntas que o assistente faz antes do chamado chegar na equipe.">

O **formulário** é a conversa do assistente: as perguntas que ele faz ao solicitante antes de passar o atendimento para a equipe.

</ManualHeader>

## Pra que serve

- **O chamado chega completo.** O atendente já recebe o número do pedido, da nota fiscal e as fotos, sem voltar perguntando.
- **O solicitante resolve sozinho, quando dá.** Uma resposta pronta ("o boleto está no portal") pode encerrar a conversa sem ocupar ninguém.
- **Todo mundo pergunta igual.** As mesmas perguntas, na mesma ordem.
- **Avisa o prazo.** Na passagem para a equipe, o assistente diz quem vai atender e em quanto tempo.

O prazo (SLA) da equipe só começa quando o solicitante termina as perguntas.

## Quando usar

O formulário é opcional. Sem ele, o atendimento vai direto para a equipe.

| Vale a pena quando...                                                  | Pode deixar sem quando...                                    |
| ---------------------------------------------------------------------- | ------------------------------------------------------------ |
| A equipe sempre precisa de um dado para começar (pedido, NF, CNPJ)     | O assunto é aberto e cada caso é diferente                   |
| O assunto exige fotos ou documentos (avaria, devolução)                | A equipe sempre precisa conversar antes de saber o que pedir |
| O assunto tem casos diferentes que mudam o que a equipe precisa        | A pergunta seria só "descreva o problema"                    |
| Existe uma resposta pronta para parte dos casos                        | O assunto é raro e o formulário daria mais trabalho          |
| Vocês querem avisar o prazo ou uma regra antes de passar para a equipe |                                                              |

:::tip Menos é mais

Peça só o que a equipe usa: cada pergunta a mais é um solicitante que desiste no meio. Na dúvida, comece sem formulário; quando a equipe perceber que sempre pergunta a mesma coisa, vira formulário.

:::

## Qual formulário vale para cada assunto

Um formulário é ligado a um setor e, se quiser, a um assunto. Vale o mais específico:

1. **Formulário do assunto**: setor e assunto preenchidos. Só esse assunto usa.
2. **Formulário geral do setor**: setor preenchido, assunto em branco. Vale para os assuntos do setor sem formulário próprio.
3. **Nenhum**: o atendimento vai direto para a equipe com a mensagem padrão.

Só existe um formulário ativo por combinação. Para trocar, edite o atual ou desligue **Está ativo** antes de ativar outro.

:::info Onde o formulário roda

Só no SAC, nos tipos de atendimento com fluxo **Formulário**. Chamado aberto pela equipe não passa pelo assistente.

:::

## Os 4 tipos de passo

Cada pergunta é um passo. A resposta decide qual passo vem depois.

| Tipo               | O que faz                                                                  | Exemplo                                              |
| ------------------ | -------------------------------------------------------------------------- | ---------------------------------------------------- |
| **Opções**         | Pergunta com botões; cada botão leva a um passo ou à equipe                | "A avaria foi na entrega ou depois?"                 |
| **Resposta livre** | O solicitante digita e segue para o passo escolhido                        | "Digite o número do pedido."                         |
| **Mensagem**       | Só um aviso; segue sozinho para o próximo passo                            | "A devolução é aceita em até 7 dias do recebimento." |
| **Fim**            | O solicitante escolhe **Finalizar atendimento** ou **Falar com atendente** | Depois de "O boleto está no portal..."               |

Botão ou resposta sem passo escolhido vai para a equipe. Todo caminho termina na equipe ou num **Fim**.

## Montar um formulário

Registros > Atendimento > **Formulários**. A lista mostra o setor, o assunto e quantos passos cada formulário tem.

![Lista de formulários do assistente](/img/zumdesk/formularios-lista.jpg)

Clique em **Novo formulário**. O editor tem quatro partes, e a **Prévia**, à direita, mostra a conversa como o solicitante vai ver.

### 1 a 3: onde vale, nome e mensagem final

<ListaCard>

1. **Onde este formulário é usado**: o **Tipo de atendimento** (setor) e, se quiser, o **Tipo de problema** (assunto). Assunto em branco vale para todos do setor sem formulário próprio.
2. **Identificação**: o **Nome do formulário**, a chave **Está ativo** e uma **Anotação interna** opcional. O solicitante não vê nenhum dos dois.
3. **Quando o assistente chama um atendente**: a mensagem que o solicitante recebe ao passar para a equipe. Um bom lugar para informar o setor e o prazo.

</ListaCard>

![Editor de formulário com a prévia da conversa](/img/zumdesk/formulario-cabecalho.jpg)

### 4: os passos da conversa

A conversa começa no passo 1. Em cada passo, o assistente manda uma mensagem e, conforme a resposta, segue para o passo que você escolher.

<ListaCard>

1. **Tipo do passo**: comece por **Opções**.
2. **O que o assistente diz ao cliente**: a pergunta. O **Nome do passo** é opcional, só para você se achar.
3. **Botões que o cliente pode clicar**: um por linha. **+ Adicionar opção** cria mais um.
4. **Leva para**: o passo seguinte de cada botão. Botão sem passo escolhido passa o solicitante para um atendente.
5. **+ Adicionar passo** para a próxima pergunta. As setas reordenam e a lixeira exclui.
6. Teste na **Prévia**: clique em todos os botões. **Recomeçar** volta ao início.
7. **Salvar**, só no final. **Cancelar** sai sem gravar.

</ListaCard>

![Passo do tipo Opções, com cada botão levando a um passo](/img/zumdesk/formulario-passos.jpg)

:::warning "Nenhuma resposta leva a este passo"

O passo ficou solto. Ligue algum botão a ele, ou exclua o passo.

:::

Para mudar um formulário que já existe: Formulários > **Ações > Editar**. É a mesma tela.

## Boas práticas

- **Uma pergunta por passo.** "Qual o pedido?" e depois "Qual a NF?", não as duas juntas.
- **Diga o formato.** "Só números", "o pedido do VendaAI", "anexe pelo clipe".
- **Até 5 perguntas** no caminho mais comum.
- **Sempre uma saída.** Um botão "Outro caso" ou "Não sei" que leva a um atendente.
- **Prazo na mensagem final.** Se mudar o SLA, mude também a mensagem do formulário e a descrição do assunto.
- **Teste antes de salvar**, percorrendo todos os botões na prévia.

Editar um formulário com atendimentos no meio é seguro: quem estava num passo excluído vai direto para a equipe. Solicitante que parou no meio e não respondeu pelo tempo das configurações (padrão: 24 horas) tem o atendimento encerrado sozinho.

## Dúvidas frequentes

**Todo assunto precisa de formulário?** Não. Sem formulário, o atendimento vai direto para a equipe.

**O formulário escolhe a equipe?** Não. Quem decide a fila é o departamento do [assunto](./assuntos).

**Posso fazer um formulário só para alguns clientes?** Não pelo formulário. Quem vê o setor é o **Vale para** do tipo de atendimento.

**Onde a equipe vê as respostas?** Na conversa do chamado, em ordem, junto com os anexos.

**O formulário conta no prazo?** Não. O SLA começa quando o assistente passa o atendimento para a equipe.
