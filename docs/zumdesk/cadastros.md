---
title: 'Cadastros'
description: 'Departamentos, pessoas, empresas, setores e assuntos, respostas padrão e avaliações: o que o gestor configura no Zumdesk.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Cadastros"
  resumo="As filas, quem atende, o que o solicitante escolhe, os textos prontos e a pesquisa final.">

O **departamento** é a fila. Cada pessoa da equipe atende um ou mais departamentos, e cada **assunto** manda os chamados para um deles. As perguntas do assistente e os prazos têm páginas próprias: [Formulários](./formularios) e [SLA](./sla).

</ManualHeader>

## Departamentos

Registros > Chamados > **Departamentos** > **Criar novo departamento**. Só nome e código. A lista mostra quantos atendentes e clientes cada um tem.

![Lista de departamentos](/img/zumdesk/departamentos.jpg)

:::warning Criou um departamento novo?

Troque o departamento dos [tipos de problema](#setores-e-assuntos) que devem ir para ele. Senão, os chamados continuam caindo na fila antiga.

:::

## Dar permissão a uma pessoa

Administração > **Usuários** (as abas filtram **Atendentes** e **Clientes**) > **Ações > Editar** > aba **Autorizações**. Pessoa nova: **Criar novo usuário** e depois a mesma aba.

![Lista de usuários](/img/zumdesk/usuarios-lista.jpg)

<ListaCard>

1. **Permissões de acesso**: os perfis da empresa (ex.: Admin, Atendente, Cliente), montados em Administração > **Autorizações**. Decidem as telas e as ações que a pessoa pode usar.
2. **Perfil de acesso**: Interno, Atendente ou Cliente. Diz se a pessoa é da equipe ou um cliente e muda os campos abaixo.
3. **Departamentos**: as filas que a pessoa atende. Pode ser mais de uma.
4. **Atendentes que acompanha** (equipe): de quem ela vê os números no dashboard. Em branco, todos.
5. **Empresa** e **Vincular chamado com** (cliente): veja [Empresas](#empresas-agrupar-clientes).
6. **Salvar**.

</ListaCard>

Para uma pessoa parar de receber chamados, tire o departamento dela ou desligue **Ativo** no cadastro. Desligar em vez de apagar mantém o histórico.

:::tip Quem vem do VendaAI não precisa ser criado

O usuário é criado no primeiro acesso: pelo **Acesso Cliente VendaAI**, como cliente; pelo ícone Z ou pelo **Acesso Usuário VendaAI**, como equipe, com as permissões padrão ou as regras da aba **Integrações** nas configurações. Confira o perfil e os departamentos depois. Veja [Abrir e acompanhar](./abrir-e-acompanhar#onde-entrar).

:::

## Empresas: agrupar clientes

A **empresa** diz que várias pessoas que abrem atendimento trabalham no mesmo cliente. É opcional e só aparece no perfil **Cliente**.

| Recurso                       | Como funciona                                                                |
| ----------------------------- | ---------------------------------------------------------------------------- |
| **Colegas veem os chamados**  | Com **Vincular chamado com**, a pessoa vê e responde os chamados dos colegas |
| **Números por empresa**       | Filtro e ranking por empresa no dashboard                                    |
| **Prazo próprio**             | Um [SLA](./sla#qual-sla-vale) com a empresa em **Onde vale**                 |
| **Nome nas respostas padrão** | A tag `{EMPRESA}` troca pelo nome da empresa do cliente                      |

<ListaCard>

1. Registros > Usuários > **Empresas** > **Criar**: nome e código. Use um código único, como o código do cliente no VendaAI ou o CNPJ.
2. No cadastro da pessoa, aba **Autorizações** > **Empresa**.
3. Se ela deve ver os chamados de colegas, escolha-os em **Vincular chamado com** (só pessoas da mesma empresa).
4. **Salvar**.

</ListaCard>

![Autorizações de um cliente com empresa e colegas vinculados](/img/zumdesk/usuario-autorizacoes.jpg)

Para ver os chamados dos colegas são precisas três coisas: **mesma empresa** nas duas pessoas, o **vínculo** no cadastro de quem vai ver e a permissão **Chamados da empresa** dela. O vínculo é de mão única: para todos se verem, vincule cada um com os outros. Na dúvida, deixe a empresa em branco: dá para preencher depois sem perder nada.

## Setores e assuntos

O solicitante escolhe primeiro o **setor** (tipo de atendimento) e depois o **assunto** (tipo de problema). É o assunto que decide a fila.

### Tipos de atendimento (o setor)

Registros > Atendimento > **Tipos de atendimento**.

![Tipos de atendimento com fluxo Formulário](/img/zumdesk/tipos-de-atendimento.jpg)

<ListaCard>

1. **Nome**: o texto do botão. A descrição aparece embaixo dele.
2. **Fluxo**: **Formulário** abre pelo chat, com o assistente; **Chamados** abre pela tela de chamado. Só o Formulário usa as [perguntas do assistente](./formularios).
3. **Departamento**: fila reserva, usada só para assuntos sem departamento próprio.
4. **Vale para**: quem pode abrir atendimento do setor, por permissão ou por usuário. Em branco, todos.
5. **Está ativo**: desligado, some do **Novo atendimento**.

</ListaCard>

### Tipos de problema (o assunto)

Registros > Atendimento > **Tipos de problema**.

![Lista de tipos de problema com departamento e setor](/img/zumdesk/tipos-de-problema.jpg)

<ListaCard>

1. **Nome**: o que o solicitante vê.
2. **Descrição**: texto livre embaixo do nome. Um bom uso é o prazo: "Prazo de resposta: até 1 dia útil".
3. **Departamento**: a fila que recebe o chamado.
4. **Prioridade padrão**: o chamado já nasce com ela.
5. **Tipo de atendimento**: em qual setor o assunto aparece.
6. **Instruções**: orientações opcionais para o solicitante.

</ListaCard>

![Edição de um tipo de problema](/img/zumdesk/tipo-de-problema-editar.jpg)

Para tirar um assunto, desligue **Está ativo** em vez de apagar: some para o solicitante e o histórico continua.

### Exemplo: um assunto novo

O Financeiro quer o assunto "Cancelamento de boleto". Nesta ordem:

<ListaCard>

1. **Equipe**: se o departamento for novo, crie e coloque as pessoas.
2. **Assunto**: Tipos de problema > **Criar**, com descrição com o prazo, departamento Financeiro e tipo de atendimento Financeiro.
3. **Perguntas** (opcional): Formulários > **Novo**, para Financeiro + Cancelamento de boleto ([Formulários](./formularios)).
4. **Prazo** (opcional): SLA > **Novo**, se o prazo for diferente do que já vale para o setor ([SLA](./sla)).
5. **Teste**: entre com um cliente de teste e abra um atendimento.

</ListaCard>

Sem formulário, o chamado vai direto para a equipe. Sem SLA próprio, vale o SLA do setor, se houver.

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

A lista completa está em **Exibir tags**, na própria tela.

![Resposta padrão com tags](/img/zumdesk/resposta-padrao-editar.jpg)

:::warning Tag ou texto para trocar?

`{PRIMEIRO_NOME}` é tag: troca sozinha. Um texto como `{DESCREVER O PRAZO}` não é tag: é um lembrete para o atendente trocar à mão antes de enviar.

:::

## Avaliações

Registros > Atendimento > **Avaliações de atendimento**. São as perguntas extras que o solicitante responde quando o chamado é finalizado, além das estrelas e do comentário, que sempre aparecem.

**Nova avaliação**: escolha o departamento e/ou o assunto e monte as perguntas. Vale a mais específica para o chamado: departamento + assunto, só o assunto, só o departamento e, por último, a geral. Para uma pesquisa parar de aparecer: **Editar** > desligue **Está ativo**.

## Outros cadastros e configurações

| O quê                       | Onde                                           | Para quê                                                                           |
| --------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| **Status**                  | Registros > Chamados > Status                  | Os status da empresa, com nome e cor                                               |
| **Motivos de encerramento** | Registros > Chamados > Motivos de encerramento | O que o atendente escolhe ao finalizar                                             |
| **Ajustes realizados**      | Registros > Chamados > Ajustes realizados      | O que foi feito para resolver, também escolhido ao finalizar                       |
| **Etiquetas**               | Registros > Projetos > Etiquetas               | Etiquetas dos cards dos quadros                                                    |
| **Funis**                   | Projetos > Gestão de projetos                  | Os quadros: etapas, membros e regras de cada coluna                                |
| **Autorizações**            | Administração > Autorizações                   | Os perfis de permissão e o que cada um pode ver e fazer                            |
| **Modelos de e-mail**       | Administração > Modelos de e-mail              | O texto de cada e-mail automático (chamado novo, resposta, pedido de avaliação...) |
| **Configurações visuais**   | Administração > Configurações visuais          | Logo, cores e foto do assistente                                                   |
| **Chamados**                | Administração > Configurações > Chamados       | Status automáticos, encaminhar, tempo obrigatório, SAC parado                      |
| **Notificações**            | Administração > Configurações > Notificações   | Avisos no sino e no Windows                                                        |
| **Integrações**             | Administração > Configurações > Integrações    | Acesso pelo VendaAI e as regras de quem entra como equipe                          |
| **Fuso horário**            | Administração > Configurações > Geral          | A hora mostrada nas telas e nos prazos                                             |

Mudou algo em Configurações e não refletiu? Algumas configurações ficam guardadas em cache: peça ao suporte da ZEROUM para limpar.
