---
title: 'Usar os painéis'
description: 'Abrir um painel, mudar o período, filtrar, exportar e criar a sua versão de um painel no SeuBI.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Usar os painéis"
  resumo="Período, filtros, exportar e a sua versão de um painel, sem mexer no oficial.">

Cada menu (ex.: Vendas, Estoque, Financeiro) lista os seus relatórios em cartões. Clique no cartão para abrir o painel.

</ManualHeader>

## Abrir um painel

Menu da esquerda > **Relatórios** > o menu do assunto > clique no cartão.

- A **estrela** do cartão marca o relatório como favorito. A busca no topo acha relatório pelo nome.
- No painel, de cima para baixo: os filtros, os cartões de resumo e as abas com as análises.
- Cada item tem, no canto, **exportar** e **maximizar**.
- Passe o mouse no **topo** do painel para ver a barra de ações: **Customizar**, **Favoritar**, **Agendar envio** e, para quem pode editar o oficial, **Editar relatório**.

![Painel aberto, com a barra de ações no topo](/img/seubi/painel.jpg)

## Período

Ícone de ajustes no canto superior direito > **Data inicial** e **Data final** > **Submeter**. Ao abrir, o painel vem no **mês atual**.

## Filtrar

- **Filtros do topo** (ex.: vendedor, cliente, região): valem para todas as abas.
- **Clique filtra**: clicar numa barra ou numa linha filtra o painel todo. O valor aparece no título do item, e o **funil com X** limpa o filtro.

## Exportar

O ícone ao lado do período exporta o painel inteiro em **PDF**, **imagem** ou **Excel**. O ícone no canto de cada item exporta só aquele item.

## A sua versão de um painel

Quer um gráfico de outro tipo, outra cor ou outra ordem das abas? Crie uma **customização**: uma cópia do painel só sua, feita no próprio navegador. O painel **oficial** não muda, e as outras pessoas continuam vendo o de sempre.

<ListaCard>

1. Abra o painel e clique em **Customizar** (na barra do topo).
2. Dê um nome (ex.: "Vendas (minha versão)") e **Salvar**.
3. O painel abre em modo de edição. Mude o que quiser (veja abaixo).
4. Salve: **Salvar** no menu do editor (☰), **Alt+S** ou **Sair da edição** (o SeuBI pergunta se quer salvar).

</ListaCard>

![Nova customização: o nome da sua versão](/img/seubi/customizar-nova.jpg)

### O que dá para mudar

Clique no item: ao lado dele aparece uma barra de botões, de cima para baixo:

| Botão                      | Para quê                                                                                                                                     |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ligações** (engrenagem)  | Trocar o que o item mostra: em **Valores** (os números, ex.: Faturado) e **Argumentos** (o eixo, ex.: Vendedor), troque ou acrescente campos |
| **Filtros** (funil)        | Filtrar só aquele item (ex.: só um grupo de produtos)                                                                                        |
| **Interatividade**         | Se clicar no item filtra o resto do painel                                                                                                   |
| **Opções** (chave)         | Legenda, rótulos, título, cores e **formatação condicional** (ex.: vermelho abaixo da meta)                                                  |
| **Converter para** (setas) | Trocar o tipo: grade por gráfico, barra por pizza... Ali também está **Duplicar item atual**, para testar outra forma sem perder a atual     |
| **Remover** (lixeira)      | Tirar um item que você não usa                                                                                                               |

Para mudar o tamanho ou a posição, arraste a borda ou a alça no topo do item.

![Converter para: os tipos de item e o Duplicar item atual](/img/seubi/customizar-converter.jpg)

![Ligações: Valores e Argumentos do gráfico](/img/seubi/customizar-ligacoes.jpg)

A customização usa **os mesmos dados do oficial**: dá para mudar o visual e os campos, mas não a consulta. E você continua vendo só o que o seu [Código](./relatorios-e-acesso#usuários-e-o-código) permite.

### Trocar de versão, compartilhar, resetar

Com pelo menos uma customização, a barra do topo ganha o **seletor de versão** (com o nome da versão aberta) e o botão **Editar customização**. No seletor:

- **Oficial**: o painel de todos.
- **Minhas customizações**: as suas. Com uma delas aberta: **Renomear**, **Compartilhar**, **Resetar para o oficial** (volta a ficar igual ao oficial, perdendo as alterações) e **Excluir customização**.
- **Compartilhadas comigo**: as que alguém compartilhou com você. Dá para só ver, **Salvar como minha** (vira uma cópia sua para editar) ou **Remover da minha lista**.

![Seletor de versão com uma customização aberta](/img/seubi/customizar-versao.jpg)

Só dá para compartilhar com quem já tem acesso ao relatório oficial. Excluir uma customização tira ela também de quem a recebeu.

:::info Não aparece o botão Customizar?

A customização depende de uma permissão do seu perfil. Peça ao administrador. Quem edita o **oficial** (o botão **Editar relatório**) também precisa de permissão própria: a mudança ali vale para todo mundo.

:::

## Dúvidas frequentes

**O painel abriu vazio.** Confira o período e os filtros. Se continuar vazio, o seu [Código](./relatorios-e-acesso#usuários-e-o-código) pode estar em branco ou errado: fale com o administrador.

**O número não bate com outro relatório.** Veja se o período e os filtros são os mesmos. Se forem, fale com o suporte informando o painel, o período e o número esperado.

**Fiz um pedido agora e ele não aparece.** Os dados chegam em cargas ao longo do dia. Espere alguns minutos e abra o painel de novo.

**Estraguei a minha customização.** No seletor de versão, use **Resetar para o oficial**.

**Agendei o envio de uma customização e não deu.** O [envio pelo WhatsApp](./ia-e-whatsapp#receber-no-whatsapp) vale só para o painel oficial.
