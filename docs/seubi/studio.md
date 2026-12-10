---
title: 'SeuBI Studio'
description: 'Instalar o SeuBI Studio, editar e criar painéis, ligar a fonte de dados, campos calculados, filtros e layouts de celular.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="SeuBI Studio"
  resumo="O programa para criar e editar os painéis do portal.">

O **SeuBI Studio** é um programa para Windows que desenha os painéis. Ele não trabalha com arquivo: **Abrir**, **Salvar** e **Salvar como** trabalham direto nos relatórios do portal. Quem vê cada painel continua sendo decidido no portal, no [Acesso](./relatorios-e-acesso#quem-vê-cada-relatório).

</ManualHeader>

## Instalar e entrar

<ListaCard>

1. O administrador liga **Acesso ao DashboardStudio** no seu cadastro (Administração > Usuários > Editar).
2. No portal, clique no seu avatar (canto superior direito) e baixe o instalador. O Studio se atualiza sozinho depois.
3. Entre com a **instância** da sua empresa (o nome que vem antes de `.seubi.com.br` no endereço do portal) e o mesmo usuário e senha do portal.

</ListaCard>

## A tela

- **Faixa de opções** (topo): **Página principal**, **Fonte de Dados** e **Visualização**. Ao selecionar um item do painel, aparecem abas coloridas com as opções dele.
- **Esquerda**: a fonte de dados e a lista de campos.
- **Coluna do meio**: os campos do item selecionado (**Valores**, **Argumentos**, **Séries**...).
- **Rodapé**: o usuário, o relatório aberto e os layouts **Desktop**, **Tablet** e **Mobile**.

## Editar um painel

<ListaCard>

1. Página principal > **Relatório** > **Abrir** e escolha o relatório.
2. Ajuste itens, filtros e abas.
3. **Relatório** > **Salvar** (ou **Ctrl+S**).

</ListaCard>

:::warning Salvar já publica

O **Salvar** grava no relatório aberto, que já está no ar para todo mundo. Para testar com segurança, trabalhe numa cópia (**Salvar como**, abaixo), confira e só depois leve a mudança para o original.

:::

## Criar um painel

### A partir de outro (o mais rápido)

<ListaCard>

1. **Relatório** > **Abrir** o painel mais parecido.
2. **Relatório** > **Salvar como**: mude o nome e o menu. **OK**.
3. Nasce um relatório novo, e o Studio passa a trabalhar nele. O original não muda.
4. Ajuste e **Salvar**.

</ListaCard>

### Do zero

<ListaCard>

1. **Relatório** > **Novo**: preencha **Menu**, **Conexão**, **Nome**, **Descrição**, **Editável**, **Ordem** e **Miniatura**. **OK**: o relatório já é criado no portal, em branco.
2. **Fonte de Dados** > **Nova Fonte de Dados** > **Procedimento armazenado** (veja [A fonte de dados](#a-fonte-de-dados)).
3. **Inserir** filtros, cartões, gráficos e abas.
4. **Salvar**.
5. No portal, defina o [Acesso](./relatorios-e-acesso#quem-vê-cada-relatório) antes de avisar as pessoas.

</ListaCard>

**Novo** e **Salvar como** pedem a permissão de criar relatórios; **Salvar**, a de editar.

## A fonte de dados

Os dados do painel vêm de uma **procedure** do banco de BI, preparada pela ZEROUM para cada assunto (o nome começa com `STP_DASH_`). Ela já entrega uma tabela única, com cliente, produto e vendedor na mesma linha: não há modelo de dados para montar.

Fonte de Dados > **Nova Fonte de Dados** > **Procedimento armazenado** > escolha a procedure e ligue os 4 parâmetros:

| Parâmetro           | Ligar a                                | Para quê                                                                                  |
| ------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------- |
| `@DTINI` e `@DTFIM` | Parâmetros do painel `DTINI` e `DTFIM` | O período. Vazio = mês atual                                                              |
| `@USUARIO`          | Parâmetro oculto `USUARIO`             | O portal preenche com o [Código](./relatorios-e-acesso#usuários-e-o-código) de quem abriu |
| `@ROTINA`           | Valor fixo (ex.: `ITENS`, `MENSAL`)    | Qual tabela a procedure devolve. Uma fonte por rotina                                     |

Para ver ou mudar depois: Fonte de Dados > Consulta > **Editar**. Precisa de uma coluna que ainda não existe? Fale com o suporte: ela entra na procedure e passa a aparecer na lista de campos.

## Montar os itens

**Página principal** > **Inserir**: grade, gráfico, pizza, cartões, pivô, mapas, **Elementos de Filtro** (lista, combo, data), texto, imagem e **Recipiente de guia** (abas).

Com o item selecionado, arraste os campos da esquerda para **Valores** e **Argumentos**. **Converter para** troca o tipo do item (ex.: grade em gráfico).

### Filtros e clique

Na aba **Informações** do item selecionado:

| Opção                           | Faz                                                                   |
| ------------------------------- | --------------------------------------------------------------------- |
| **Filtro Mestre Múltiplo**      | O clique no item filtra os outros. Prefira o Múltiplo ao Único        |
| **Filtro entre Fonte de Dados** | O filtro vale também para itens de outras fontes, pelo nome da coluna |
| **Ignorar Filtro Principal**    | O item não reage aos filtros (ex.: um total geral)                    |
| **Expandir**                    | Drill-down (ex.: grupo, depois produto)                               |

### Formatação

- **Editar regras** (Página principal > Itens): cor por valor, barras, ícones.
- **Moeda**: R$ no painel todo. O formato de cada número fica na seta do campo, em **Valores**.
- Aba colorida do item (estilo e layout): legenda, rótulos, eixo.

### Celular e tablet

Os layouts **Tablet** e **Mobile** (rodapé) partem do Desktop. **Pré-visualizar** mostra no tamanho do aparelho.

## Campos calculados

Selecione a fonte na lista de campos > Fonte de Dados > **Adicionar campo calculado**. Colunas entre colchetes (`[Valor]`); o editor lista as funções e as colunas. Depois, arraste o campo para **Valores** e escolha a agregação na seta dele.

| Para               | Use                                                       | Exemplo                                             |
| ------------------ | --------------------------------------------------------- | --------------------------------------------------- |
| Somar, média...    | `Sum()`, `Avg()`, `Min()`, `Max()`                        | `Sum([Valor])`                                      |
| Contar sem repetir | `CountDistinct()`                                         | `CountDistinct([Pedido])`                           |
| Condição           | `Iif(cond, se_sim, se_não)`                               | `Iif([Dias_Sem_Comprar] > 180, 'Inativo', 'Ativo')` |
| Dividir sem erro   | `Iif` no denominador                                      | `Iif(Sum([Qtd]) = 0, 0, Sum([Valor]) / Sum([Qtd]))` |
| Datas              | `GetYear()`, `GetMonth()`, `AddMonths()`, `DateDiffDay()` | `DateDiffDay([Data_Pedido], Today())`               |
| Texto              | `+`, `Upper()`, `Contains()`                              | `[UF] + ' - ' + [Cidade]`                           |

Sem fórmula, na seta da medida em **Valores**: **Percentual do total**, **Total acumulado**, **Diferença**, **% de variação** e **Ranking**.

:::tip Cuidados com contas

- Margem e ticket: some o numerador e o denominador e só depois divida. Nunca faça média de uma coluna de percentual.
- Divisão entre inteiros dá 0: use `1.0 *` ou `ToDouble()`.
- Percentual: o campo devolve fração (0,25) e o formato do número é %.

:::

## Vindo do Power BI

| No Power BI                       | No SeuBI                                                                    |
| --------------------------------- | --------------------------------------------------------------------------- |
| Modelo de dados e relacionamentos | A procedure já entrega a tabela pronta                                      |
| Medidas em DAX                    | Campo calculado, com funções parecidas (`Sum`, `Iif`, `CountDistinct`)      |
| Medidas rápidas                   | Cálculos na seta da medida (% do total, acumulado, ranking)                 |
| Segurança por linha (RLS)         | O **Código** do usuário vai para a procedure, que devolve só as linhas dele |
| Segmentação                       | **Elementos de Filtro** no topo do painel                                   |
| Páginas do relatório              | Abas (**Recipiente de guia**) num mesmo painel                              |
| Atualização agendada              | Não precisa: o painel lê o banco a cada abertura                            |
| Publicar no workspace             | O **Salvar** do Studio já publica                                           |
| Relatório `.pbix` pronto          | Tipo **Power BI** no cadastro do relatório, dentro do portal                |

## Dúvidas frequentes

**Salvei e ninguém vê o painel novo.** Defina o [Acesso](./relatorios-e-acesso#quem-vê-cada-relatório) e o menu no portal.

**O painel aparece vazio no Studio.** O Studio usa o Código do seu usuário. Confira o seu Código e o período.

**O clique num gráfico não filtra o resto.** Ligue **Filtro Mestre Múltiplo** no item e, se os outros itens usam outra fonte, **Filtro entre Fonte de Dados**.

**Quero só mudar um gráfico para mim.** Não precisa do Studio: use a [customização](./paineis#a-sua-versão-de-um-painel) no portal.
