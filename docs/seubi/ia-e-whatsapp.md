---
title: 'IA e WhatsApp'
description: 'Perguntar à IA sobre o painel aberto e agendar o envio de um painel para o WhatsApp no SeuBI.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="IA e WhatsApp"
  resumo="Pergunte à IA sobre o painel aberto e receba o painel no WhatsApp, com ou sem análise.">

As duas funções partem do painel aberto e dependem de permissões do seu perfil. Se o botão não aparecer, peça ao administrador.

</ManualHeader>

## Perguntar à IA

Abra o painel e clique no **botão redondo** no canto inferior direito (**Análise com IA**).

A IA lê os **dados visíveis**, com o período e os filtros aplicados, e responde em português. Exemplos de pergunta:

- "Quais os 5 clientes que mais compraram no período?"
- "Compare este mês com o mesmo mês do ano passado."
- "Quais regiões caíram e quanto?"
- "Resuma este painel em 3 pontos para a diretoria."

![Análise com IA aberta, com as sugestões de pergunta](/img/seubi/ia-sugestoes.jpg)

<ListaCard>

1. Escreva a pergunta e tecle **Enter** (**Shift+Enter** pula linha). As **Sugestões** dão um ponto de partida.
2. Mudou um filtro? A conversa marca **Filtros alterados** e a próxima resposta já usa os dados novos.
3. **Gerar novamente** refaz a resposta; **Nova conversa** começa do zero.

</ListaCard>

![Pergunta e resposta da IA sobre o painel, com dados de exemplo](/img/seubi/ia-resposta.jpg)

:::warning Confira os números importantes

A IA pode errar. Antes de repassar um número, confira no próprio painel. Ela vê só o que você vê: os dados do seu Código, no período e nos filtros da tela.

:::

### Assistente de IA fora do portal

O SeuBI também se conecta a assistentes de IA que aceitam **MCP** (ex.: Claude). Com isso, dá para pedir em português, fora do portal: "mostre a prévia do painel de Vendas do mês passado", "duplique o painel de Estoque", "deixe o Financeiro só para o perfil Admin". O assistente entra com o seu usuário e senha do SeuBI e age com as suas permissões.

A conexão depende de uma permissão própria. Para configurar, fale com o suporte da ZEROUM.

:::warning Gravar pelo assistente é para valer

Criar usuário, mudar acesso e salvar painel pelo assistente valem na hora para todo mundo. Peça para ele mostrar o que vai fazer antes de confirmar e teste numa cópia.

:::

## Receber no WhatsApp

Agende um painel para chegar como **imagem** no seu WhatsApp, nos dias e horários que escolher. Se quiser, a IA manda junto uma análise em texto.

Antes, o seu usuário precisa de um **celular cadastrado** (Administração > Usuários > Editar > **Número de telefone**). Sem ele, não dá para ativar o agendamento.

<ListaCard>

1. Abra o painel **oficial** e clique em **Agendar envio** (ícone do WhatsApp, no topo) > **Novo agendamento**.
2. **Nome** e **Descrição**: vão na legenda da imagem.
3. **Formato** (só aparece se o painel tiver mais de um, ex.: versão para tablet ou celular): qual versão receber.
4. **Dias da semana** e **Horários**: em **Horários fixos** (ex.: 08:00 e 18:00) ou em **Intervalo** (ex.: das 08:00 às 18:00, a cada 2 h), com o **Fuso horário**. **Próximos envios** mostra quando vai chegar.
5. **Enviar com os filtros atuais do painel** (opcional): grava os filtros que estão na tela. Desmarcado, o painel sai sem filtros.
6. **Enviar análise de IA** (opcional): em **O que a IA deve analisar**, escreva o pedido (ex.: "compare as vendas de ontem com a média da semana"). Em branco, ela faz um resumo executivo. O texto chega numa mensagem logo depois da imagem.
7. Confira **Ativo** e **Salvar**.

</ListaCard>

![Agendamentos de envio, ainda sem nenhum agendamento](/img/seubi/whatsapp-agendamentos.jpg)

![Novo agendamento preenchido: dias úteis às 08:00, com análise de IA](/img/seubi/whatsapp-novo.jpg)

Em **Agendamentos de envio** (o mesmo botão) ficam todos os seus agendamentos, com o próximo envio de cada um e quantos estão ativos (ex.: "0 de 3 ativos"). Ali dá para **Enviar agora** (para testar), **Editar**, pausar (desligar **Ativo**) e **Deletar**.

O período é recalculado a cada envio, pelo padrão do painel (em geral, o mês atual na data do envio). O painel sai com os dados do **seu** Código, como quando você abre.

## Dúvidas frequentes

**O botão Agendar envio está apagado.** Ele não funciona numa [customização](./paineis#a-sua-versão-de-um-painel) nem com o painel em edição. Volte para a versão **Oficial**.

**Não consigo ativar o agendamento.** Falta o celular no seu cadastro, o envio por WhatsApp ainda não foi configurado na empresa ou você chegou ao limite de agendamentos ativos: pause outro antes.

**A imagem chegou sem a análise.** A análise depende da permissão de IA. Sem ela, o envio sai só com a imagem e um aviso.

**A IA disse um número diferente do painel.** Vale o painel. Confira se a pergunta e os filtros eram os mesmos e, se puder, reformule a pergunta.

**Posso receber o painel de outra pessoa?** Não: o envio sai sempre com os dados do seu Código, para o seu celular.
