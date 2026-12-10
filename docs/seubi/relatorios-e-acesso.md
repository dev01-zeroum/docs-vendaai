---
title: 'Relatórios e acesso'
description: 'Criar relatórios e menus, cadastrar usuários com o Código, montar perfis de permissão e liberar cada painel para quem deve ver.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Relatórios e acesso"
  resumo="Menus, relatórios, usuários, perfis e quem vê cada painel.">

O administrador organiza o portal: cria os **menus** e os **relatórios**, cadastra as **pessoas** e decide **quem vê** cada painel. O desenho do painel em si é feito no [SeuBI Studio](./studio).

</ManualHeader>

## Menus

Registros > **Menu** > **Criar novo menu**: nome, ícone e ordem. O menu agrupa os relatórios de um assunto (ex.: Vendas, Estoque, Financeiro) e precisa existir antes do relatório.

## Criar um relatório

Há dois caminhos:

- **No Studio**: para um painel novo. O Studio cria o relatório no portal e você já desenha. É o caminho do dia a dia: veja [Criar um painel](./studio#criar-um-painel).
- **No portal**: para relatório que não é desenhado no Studio (Power BI, Link, Apresentação) ou para cadastrar um painel pronto.

Registros > Relatórios > **Criar novo relatório**:

<ListaCard>

1. Aba **Relatório**: **Nome** e **Descrição** (o que aparece no cartão), **Tipo de relatório**, **Menu** e **Ordem**. Os outros campos mudam conforme o tipo.
2. Aba **Miniatura do card**: ícone e cores, ou uma imagem.
3. Aba **Acesso**: quem vê (veja abaixo).
4. **Salvar**.

</ListaCard>

| Tipo                     | Para quê                                                       |
| ------------------------ | -------------------------------------------------------------- |
| **Dashboard**            | Os painéis do SeuBI, desenhados no Studio                      |
| **PivotGrid** e **Grid** | Tabela dinâmica e grade                                        |
| **Power BI**             | Um relatório do Power BI dentro do portal, ao lado dos painéis |
| **Link**                 | Uma página externa dentro do portal                            |
| **Apresentação**         | Vários painéis girando sozinhos, para deixar numa TV           |

No dashboard, **É editável?** libera abrir o painel no Studio.

### Editar, duplicar e apagar

No **…** do cartão do relatório:

- **Editar**: o mesmo cadastro acima.
- **Duplicar**: cria uma "(cópia)" com o mesmo painel e o mesmo acesso. É o jeito seguro de testar mudanças num painel em uso.
- **Deletar**: apaga o relatório e os agendamentos de envio dele.

## Quem vê cada relatório

Registros > Relatórios > **Ações** > **Editar** > aba **Acesso**. Libere por qualquer combinação de:

- **Usuários**: pessoas específicas (ex.: só a diretoria).
- **Autorizações**: perfis inteiros (ex.: todos os vendedores).
- **Unidades organizacionais**: áreas ou filiais.

:::warning Acesso em branco = todos veem

Um relatório novo nasce aberto para todos. Defina o **Acesso** antes de avisar as pessoas, principalmente em painéis com margem, comissão ou financeiro.

:::

Na aba **Autorizações** (ou **Usuários**), clique em **Adicionar autorização**, marque o perfil e **Salvar**; depois **Salvar** o relatório.

![Aba Acesso do relatório, liberado só para o perfil Vendedor](/img/seubi/relatorio-acesso.jpg)

A lista de relatórios mostra **Restrito** ou **Todos** em cada um.

## Usuários e o Código

Administração > **Usuários** > **Criar novo usuário**, ou **Ações** > **Editar**.

<ListaCard>

1. Aba **Informações de usuário**: nome, login, e-mail e **Número de telefone** (é para onde vai o [envio pelo WhatsApp](./ia-e-whatsapp#receber-no-whatsapp)). **Acesso ao DashboardStudio** libera o [SeuBI Studio](./studio) para a pessoa.
2. Aba **Autorizações**: os perfis da pessoa e o **Código**.
3. **Salvar**.

</ListaCard>

![Cadastro do usuário, aba Autorizações: perfil Vendedor e o Código](/img/seubi/usuario-codigo.jpg)

### O que é o Código

O login do SeuBI diz **quem entrou**. O **Código** diz **de quem são os números** que essa pessoa vê. Toda vez que um painel abre, o SeuBI manda o Código para o banco, e o banco devolve só as linhas daquele Código.

**O Código é o login da pessoa no VendaAI**, em letras minúsculas. Exemplo:

| No VendaAI, o usuário...                           | Código no SeuBI | Vê no painel                       |
| -------------------------------------------------- | --------------- | ---------------------------------- |
| `joao.silva`, ligado ao vendedor 001               | `joao.silva`    | Só as vendas do vendedor 001       |
| `maria.lima`, ligada aos vendedores 001, 002 e 003 | `maria.lima`    | As vendas dos três (a equipe dela) |
| `admin`, sem vendedor ligado                       | `admin`         | Todas as vendas                    |
| (não existe no VendaAI)                            | `joao.slva`     | Nada: o painel abre vazio          |
| (em branco)                                        |                 | Nada: o painel abre vazio          |

Ou seja: **quem decide quais vendedores a pessoa enxerga é o cadastro dela no VendaAI**, em Administração > Usuários > Editar > aba **Autorizações** > **Vendedores**. Usuário do VendaAI **sem nenhum vendedor ligado vê todos**. O SeuBI só repete o login para saber qual cadastro usar.

Para mudar o que alguém vê no SeuBI (ex.: um supervisor que passou a cuidar de mais um vendedor), ajuste os vendedores dele **no VendaAI**. A mudança chega ao SeuBI na próxima carga.

:::warning O Código precisa estar certo

- Sem Código, ou com um login que não existe no VendaAI, o painel abre **vazio**.
- Com o login de **outra pessoa**, ela passa a ver a carteira dessa outra pessoa. Confira sempre letra por letra.
- Usuário **inativo** no VendaAI também faz o painel abrir vazio.

:::

:::info Os dados vêm do ERP, não do VendaAI?

Aí o Código segue a regra combinada na implantação (ex.: o código do vendedor no ERP). A ZEROUM informa qual usar.

:::

Para uma pessoa parar de acessar, desligue **Ativar** no cadastro. Desligar em vez de apagar mantém o histórico.

## Perfis de permissão

Os perfis decidem **o que a pessoa pode fazer** no portal. Cada empresa monta os seus, com o nome que quiser (ex.: Admin, Diretoria, Vendedor, TI).

Administração > **Autorizações** > **Criar nova autorização**: dê o nome e marque as permissões. Depois, ligue o perfil às pessoas na aba **Autorizações** do cadastro de cada uma.

| Permissão (em Relatórios) | Libera                                                                     |
| ------------------------- | -------------------------------------------------------------------------- |
| **Relatórios**            | Abrir os painéis                                                           |
| **Análise com IA**        | O botão da [IA](./ia-e-whatsapp#perguntar-à-ia) no painel                  |
| **Agendamentos de envio** | O [envio pelo WhatsApp](./ia-e-whatsapp#receber-no-whatsapp)               |
| **Customizar relatórios** | Criar a [própria versão](./paineis#a-sua-versão-de-um-painel) de um painel |

Para achar rápido, digite "Relatórios" na busca da árvore de permissões.

![Perfil Vendedor: Relatórios com Agendamentos de envio e Análise com IA](/img/seubi/autorizacao-vendedor.jpg)

Em **Administração** ficam as permissões de cadastro: relatórios (criar, editar), menus, usuários e autorizações.

Exemplo de montagem:

| Perfil (ex.)  | Permissões                                                                                     |
| ------------- | ---------------------------------------------------------------------------------------------- |
| **Vendedor**  | Relatórios, Análise com IA, Agendamentos de envio                                              |
| **Diretoria** | O mesmo do vendedor + Customizar relatórios                                                    |
| **TI**        | Tudo de Relatórios + criar e editar relatórios e menus + Acesso ao DashboardStudio no cadastro |
| **Admin**     | Tudo, inclusive usuários e autorizações                                                        |

:::tip Perfil não é o mesmo que acesso ao painel

O perfil diz o que a pessoa **pode fazer**. Quais painéis ela vê fica no [Acesso](#quem-vê-cada-relatório) de cada relatório, e quais linhas, no [Código](#usuários-e-o-código).

:::

## Dúvidas frequentes

**A pessoa não vê um relatório.** Confira o **Acesso** do relatório: ela, um perfil dela ou a unidade dela precisa estar lá (ou tudo em branco).

**O painel abre vazio para uma pessoa.** Confira o **Código** dela.

**Um vendedor está vendo números de outro.** O **Código** dele está errado. Corrija na hora.

**Criei o relatório e não aparece no menu.** Confira o **Menu** no cadastro do relatório e o **Acesso**.

**A pessoa não consegue entrar no Studio.** Ligue **Acesso ao DashboardStudio** no cadastro dela e confira se o perfil tem as permissões de relatório.
