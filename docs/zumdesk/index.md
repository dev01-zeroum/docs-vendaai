---
title: 'Sobre o Zumdesk'
description: 'Visão geral do Zumdesk: o caminho de um atendimento, os status e quem vê o quê.'
hide_title: true
---

import ProdutoSobre from '@site/src/components/produtos/ProdutoSobre';
import LinksGrid from '@site/src/components/shared/LinksGrid';

<ProdutoSobre
  produto="zumdesk"
  titulo="Sobre o Zumdesk"
  resumo="O caminho de um atendimento, os status e quem vê o quê."
  destaques={[
    {icon: 'ticket', titulo: 'Chamados e SAC', desc: 'O cliente abre pelo assistente e a equipe recebe o chamado completo.'},
    {icon: 'clock', titulo: 'SLA', desc: 'Prazo de resposta e de solução por prioridade, no horário de expediente.'},
    {icon: 'kanban', titulo: 'Quadros de projetos', desc: 'Quando o ajuste é de outra área, o chamado vira card no quadro.'},
    {icon: 'chart', titulo: 'Dashboard', desc: 'Chamados por empresa, departamento e tipo de problema.'},
  ]}>

**Zumdesk** é a central de atendimento da ZEROUM. O cliente abre o atendimento, um assistente faz as perguntas certas e a equipe recebe o chamado já completo, com prazo e histórico num só lugar.

</ProdutoSobre>

## O caminho de um atendimento

Cada etapa depende de um cadastro. Se algo sair do esperado, confira o cadastro daquela etapa.

| Etapa               | O que acontece                                        | Cadastro que decide                       |
| ------------------- | ----------------------------------------------------- | ----------------------------------------- |
| 1. Novo atendimento | O solicitante clica em **Novo atendimento**           | Permissões do usuário                     |
| 2. Setor            | Escolhe o setor (Comercial, Financeiro...)            | [Tipo de atendimento](./assuntos)         |
| 3. Assunto          | Escolhe o assunto (2ª via de boleto, devolução...)    | [Tipo de problema](./assuntos)            |
| 4. Perguntas        | O assistente pergunta pedido, nota fiscal, fotos      | [Formulário](./formularios)               |
| 5. Equipe           | O chamado entra na fila do departamento do assunto    | [Departamento](./pessoas-e-departamentos) |
| 6. Prazo            | O relógio do SLA corre conforme o horário configurado | [SLA](./sla)                              |
| 7. Finalização      | A equipe finaliza e o solicitante avalia              | [Avaliação](./respostas-e-avaliacoes)     |

## Os status

| Status                               | Quer dizer                                                 |
| ------------------------------------ | ---------------------------------------------------------- |
| **No assistente**                    | O solicitante ainda está respondendo as perguntas          |
| **Aguardando Atendimento**           | Na fila: ninguém assumiu ainda, ou o solicitante respondeu |
| **Em Atendimento**                   | Um atendente está cuidando                                 |
| **Aguardando Solicitante**           | A equipe espera uma resposta de quem abriu                 |
| **Aguardando terceiros / Aprovação** | Depende de outra área ou de um fornecedor                  |
| **Finalizado**                       | Encerrado. Fica só para consulta                           |

Em quais status o prazo corre e em quais ele pausa é configurável em cada [SLA](./sla).

## Quem vê o quê

O que cada pessoa vê depende da **permissão** (Cliente, Atendente ou Admin) e dos **departamentos** no cadastro dela. Neste manual, "gestor" é quem tem a permissão Admin.

| Cliente                           | Atendente                                    | Admin                                |
| --------------------------------- | -------------------------------------------- | ------------------------------------ |
| Abre atendimento pelo SAC         | Vê os chamados dos seus departamentos        | Tudo o que o atendente faz           |
| Vê só os próprios chamados        | Responde, muda o status, encaminha, finaliza | Vê todos os chamados                 |
| Conversa, anexa arquivos e avalia |                                              | Dashboard, cadastros e configurações |

:::warning Atendente sem departamento

Um atendente sem nenhum departamento no cadastro vê os chamados de **todos** os departamentos. Sempre preencha.

:::

<LinksGrid
  eyebrow="Por onde começar"
  titulo="Escolha o seu caminho"
  lead="Cada guia é independente: leia só o que for do seu papel."
  items={[
    {
      icon: 'user',
      titulo: 'Vou abrir um chamado',
      desc: 'Acesso com o usuário do VendaAI, abertura do atendimento, acompanhamento e avaliação.',
      href: '/zumdesk/acesso',
    },
    {
      icon: 'support',
      titulo: 'Sou da equipe',
      desc: 'A fila do dia, como atender, responder, encaminhar e finalizar.',
      href: '/zumdesk/atender',
    },
    {
      icon: 'gear',
      titulo: 'Sou gestor',
      desc: 'Departamentos, assuntos, formulários do assistente, SLA e respostas padrão.',
      href: '/zumdesk/pessoas-e-departamentos',
    },
    {
      icon: 'search',
      titulo: 'Consulta rápida',
      desc: 'As tarefas mais comuns em uma linha e onde olhar quando algo der errado.',
      href: '/zumdesk/consulta-rapida',
    },
  ]}
/>
