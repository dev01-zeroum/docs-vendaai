---
title: 'Sobre o Zumdesk'
description: 'Visão geral do Zumdesk: o caminho de um atendimento, os status, quem vê o quê e onde olhar quando algo der errado.'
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

| Etapa               | O que acontece                                        | Cadastro que decide                                   |
| ------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| 1. Novo atendimento | O solicitante clica em **Novo atendimento**           | Permissões do usuário                                 |
| 2. Setor            | Escolhe o setor (Comercial, Financeiro...)            | [Tipo de atendimento](./cadastros#setores-e-assuntos) |
| 3. Assunto          | Escolhe o assunto (2ª via de boleto, devolução...)    | [Tipo de problema](./cadastros#setores-e-assuntos)    |
| 4. Perguntas        | O assistente pergunta pedido, nota fiscal, fotos      | [Formulário](./formularios)                           |
| 5. Equipe           | O chamado entra na fila do departamento do assunto    | [Departamento](./cadastros#departamentos)             |
| 6. Prazo            | O relógio do SLA corre conforme o horário configurado | [SLA](./sla)                                          |
| 7. Finalização      | A equipe finaliza e o solicitante avalia              | [Avaliação](./cadastros#avaliações)                   |

## Os status

Cada empresa cadastra os próprios status, com nome e cor, em Registros > Chamados > **Status**. Por isso os nomes mudam de uma empresa para outra. Dois pontos valem para todas:

- **No assistente** é uma etiqueta, não um status: o solicitante ainda está respondendo as perguntas e o prazo da equipe não começou.
- **Finalizado** encerra o chamado. Ele fica só para consulta e o solicitante recebe a avaliação.

Qual status o sistema aplica sozinho (chamado novo, resposta do cliente, **Iniciar atendimento**) fica em Administração > Configurações > aba **Chamados**. Em quais status o prazo corre e em quais pausa é configurável em cada [SLA](./sla).

## Quem vê o quê

O que cada pessoa vê depende das **permissões** e dos **departamentos** no cadastro dela. As permissões são perfis que cada empresa monta; a tabela abaixo usa os mais comuns. Neste manual, "gestor" é quem tem a permissão Admin.

| Cliente                           | Atendente                                    | Admin                                |
| --------------------------------- | -------------------------------------------- | ------------------------------------ |
| Abre atendimento pelo SAC         | Vê os chamados dos seus departamentos        | Tudo o que o atendente faz           |
| Vê só os próprios chamados        | Responde, muda o status, encaminha, finaliza | Vê todos os chamados                 |
| Conversa, anexa arquivos e avalia | Cria cards para outra área                   | Dashboard, cadastros e configurações |

:::warning Atendente sem departamento

Um atendente sem nenhum departamento no cadastro vê os chamados de **todos** os departamentos e é avisado de todo chamado novo. Sempre preencha.

:::

## Deu problema? Onde olhar

Antes de pedir ajuda, confira o cadastro indicado.

| Sintoma                                  | Onde olhar                                                      |
| ---------------------------------------- | --------------------------------------------------------------- |
| Chamado na fila errada                   | Departamento do tipo de problema                                |
| Assunto não aparece para o solicitante   | Tipo de problema ativo e com setor; setor ativo e **Vale para** |
| Atendente não vê a fila                  | Departamentos no cadastro dele                                  |
| Atendente vê chamados de todos           | Está sem departamento, ou tem a permissão Admin                 |
| Cliente entrou como atendente            | **Perfil de acesso** no cadastro dele                           |
| Prazo errado                             | SLA e descrição do assunto                                      |
| Pergunta errada no assistente            | Formulário do assunto                                           |
| Pesquisa errada no final                 | Avaliações (departamento e assunto)                             |
| Quadro aparecendo para todos             | Membros do quadro                                               |
| "Permissões necessárias não concedidas"  | Permissões da pessoa em Usuários                                |
| Atendente vê "Novo atendimento"          | Permissões "Criar novo chamado" e "Criar SAC" do perfil dele    |
| Hora errada na tela                      | Fuso horário em Configurações > Geral                           |

Ainda não resolveu? Fale com o suporte da ZEROUM informando o **número do chamado** e um **print** da tela.

<LinksGrid
  eyebrow="Por onde começar"
  titulo="Escolha o seu caminho"
  lead="Cada guia é independente: leia só o que for do seu papel."
  items={[
    {
      icon: 'user',
      titulo: 'Vou abrir um atendimento',
      desc: 'Primeiro acesso, abertura, acompanhamento e avaliação.',
      href: '/zumdesk/abrir-e-acompanhar',
    },
    {
      icon: 'support',
      titulo: 'Sou da equipe',
      desc: 'A fila, a conversa, os cards para outra área e o dashboard.',
      href: '/zumdesk/atender',
    },
    {
      icon: 'gear',
      titulo: 'Sou gestor',
      desc: 'Pessoas, assuntos, formulários, SLA, respostas padrão e avaliações.',
      href: '/zumdesk/cadastros',
    },
  ]}
/>
