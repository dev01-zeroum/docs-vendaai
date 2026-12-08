---
title: 'Consulta rápida'
description: 'As tarefas mais comuns do Zumdesk em uma linha cada, e onde olhar quando algo der errado.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';

<ManualHeader
  titulo="Consulta rápida"
  resumo="As tarefas mais comuns e onde olhar quando algo der errado.">

Uma linha por tarefa, com o caminho no menu e a página que explica com calma.

</ManualHeader>

## Quero fazer

| Quero...                              | Caminho                                          | Veja                                                              |
| ------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------- |
| Um assunto novo no SAC                | Tipo de problema > Formulário > SLA              | [Setores e assuntos](./assuntos#exemplo-completo-um-assunto-novo) |
| Que um assunto vá para outra equipe   | Tipo de problema > Editar > Departamento         | [Setores e assuntos](./assuntos)                                  |
| Uma equipe nova                       | Departamento > pessoas > tipos de problema       | [Pessoas e departamentos](./pessoas-e-departamentos)              |
| Uma pessoa nova na equipe             | Usuários > Editar > Autorizações > Departamentos | [Pessoas e departamentos](./pessoas-e-departamentos)              |
| Que alguém pare de receber chamados   | Tirar o departamento dela, ou desligar Ativo     | [Pessoas e departamentos](./pessoas-e-departamentos)              |
| Mudar uma pergunta do assistente      | Formulários > Editar > Passos > Salvar           | [Formulários do assistente](./formularios)                        |
| Mudar um prazo                        | SLA > Metas, e a descrição do assunto            | [SLA](./sla)                                                      |
| Esconder um assunto                   | Tipo de problema > desligar Está ativo           | [Setores e assuntos](./assuntos)                                  |
| Um texto pronto novo                  | Respostas padrão > Criar                         | [Respostas padrão](./respostas-e-avaliacoes)                      |
| Mudar ou desligar uma pesquisa        | Avaliações > Editar                              | [Avaliações](./respostas-e-avaliacoes#avaliações)                 |
| Gestor ver só a equipe dele           | Usuários > Atendentes que acompanha              | [Dashboard](./dashboard-e-quadros)                                |
| Pedir um ajuste ao N2 (ou outra área) | Chamado > Criar card > Responsável               | [Atender chamados](./atender#pedir-ajuda-a-outra-área-da-equipe)  |
| Esconder um quadro                    | Quadro > + > membros da área                     | [Quadros](./dashboard-e-quadros#quadros-de-atendimento)           |

## Deu problema? Onde olhar

Antes de pedir ajuda, confira o cadastro indicado.

| Sintoma                                     | Onde olhar                                                    |
| ------------------------------------------- | ------------------------------------------------------------- |
| Chamado na fila errada                      | Departamento do tipo de problema                              |
| Assunto não aparece para o solicitante      | Tipo de problema ativo e com setor; setor ativo e "Vale para" |
| Atendente não vê a fila                     | Departamentos no cadastro dele                                |
| Atendente vê chamados de todos              | Está sem departamento, ou é Admin                             |
| Prazo errado                                | SLA e descrição do assunto                                    |
| Pergunta errada no assistente               | Formulário do assunto                                         |
| Pesquisa errada no final                    | Avaliações (departamento e assunto)                           |
| Quadro aparecendo para todos                | Membros do quadro                                             |
| "Permissões necessárias não são concedidas" | Autorização da pessoa em Usuários                             |
| Atendente vê "Novo atendimento"             | Permissões "Criar novo chamado" e "Criar SAC" da autorização  |
| Hora errada na tela                         | Fuso horário em Configurações                                 |

Ainda não resolveu? Fale com o suporte da ZEROUM informando o **número do chamado** e um **print** da tela.
