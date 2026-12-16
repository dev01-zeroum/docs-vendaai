---
title: 'Negócios e Atividades'
description: 'O CRM do VendaAI: o funil de vendas, os negócios, as atividades (ligações, visitas e reuniões) e o calendário.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Negócios e Atividades"
  resumo="O funil de vendas e a agenda do time comercial.">

Em **Negócios** você acompanha cada oportunidade de venda pelas etapas do funil. Em **Atividades** ficam as ligações, visitas e reuniões ligadas a esses negócios.

</ManualHeader>

## O funil (Kanban)

Abra **Negócios** no menu. Cada coluna é uma **etapa** do funil, e cada cartão é um **negócio**.

![Funil de vendas em colunas, com os negócios de cada etapa](/img/manual/negocios/kanban.jpg)

<ListaCard
  items={[
    { titulo: 'Topo da coluna', desc: 'O nome da etapa, a soma dos valores e a quantidade de negócios.' },
    { titulo: 'Mudar de etapa', desc: 'Arraste o cartão para outra coluna.' },
    { titulo: 'Ícone no canto do cartão', desc: 'Calendário verde: tem atividade em dia. Relógio vermelho: tem atividade atrasada. Alerta amarelo: nenhuma atividade agendada.' },
    { titulo: 'Trocar de funil', desc: 'Use o seletor no canto superior esquerdo (ex.: "Funil de Vendas"). A empresa pode ter vários funis.' },
  ]}
/>

As abas do topo mostram os mesmos negócios de outros jeitos:

- **Lista:** os negócios em tabela, com a etapa, o valor, a próxima atividade e a previsão de fechamento.
- **Atividades** e **Calendário:** as atividades, explicadas mais abaixo.
- **Agendas de Reunião:** páginas públicas em que o cliente escolhe um horário para uma reunião com você.

![Negócios na aba Lista](/img/manual/negocios/lista.jpg)

## Criar um negócio

Clique em **+ Negócio**, no canto superior direito.

![Janela Criar novo negócio](/img/manual/negocios/criar-negocio.jpg)

<ListaCard>

1. Busque a **Empresa / Cliente**. Você também pode buscar um prospect ou criar um novo.
2. Confira o **Funil** e clique na **Etapa do Funil** em que o negócio começa.
3. Escolha o **Responsável**.
4. Preencha, se quiser: **Nome do Negócio**, **Canal de Contato**, **Previsão de fechamento**, **Etiquetas** e **Valor**.
5. Na aba **Produtos**, adicione os produtos da proposta. Na aba **Contatos**, as pessoas do cliente.
6. Clique em **Criar**.

</ListaCard>

## Acompanhar e fechar um negócio

Clique num cartão para abrir o negócio.

![Negócio aberto, com as etapas, os detalhes, as anotações e as próximas atividades](/img/manual/negocios/negocio.jpg)

<ListaCard
  items={[
    { titulo: 'Etapas no topo', desc: 'Clique numa etapa para mover o negócio. Abaixo de cada etapa aparece há quanto tempo o negócio está nela.' },
    { titulo: 'Ganho e Perdido', desc: 'Encerram o negócio. Em Perdido, você informa o motivo da perda. Negócios encerrados saem do Kanban.' },
    { titulo: 'Anotações, Atividades, Vendas e Anexos', desc: 'Registre o que foi conversado, agende a próxima atividade, crie um pedido ligado ao negócio ou anexe arquivos.' },
    { titulo: 'Timeline', desc: 'O histórico do negócio: mudanças de etapa, anotações e atividades.' },
  ]}
/>

## Atividades

Abra **Atividades** no menu (ou a aba **Atividades** dentro de Negócios). A lista mostra todas as atividades do funil escolhido.

![Lista de atividades, com tipo, status, negócio, datas e responsável](/img/manual/negocios/atividades.jpg)

<ListaCard
  items={[
    { titulo: 'Tipo', desc: 'Ligar, Tarefa, Prazo, Email ou Reunião. A empresa cadastra os tipos em Registros > CRM.' },
    { titulo: 'Status', desc: 'Aguardando: ainda vai acontecer. Atrasado: a data final passou e a atividade não foi concluída. Finalizado: concluída.' },
    { titulo: 'Nova atividade', desc: 'Clique em + Atividade, escolha o tipo, o negócio, o responsável e as datas.' },
    { titulo: 'Concluir', desc: 'Marque a bolinha da atividade dentro do negócio, ou abra a atividade e conclua.' },
  ]}
/>

A aba **Calendário** mostra as mesmas atividades por **Mês**, **Semana**, **Dias úteis** ou **Agenda**. As cores seguem o status: azul aguardando, verde finalizado, laranja finalizado com atraso e vermelho atrasado.

![Calendário de atividades no modo Mês](/img/manual/negocios/calendario.jpg)

## Criar ou mudar um funil

No seletor de funil, clique em **Criar Novo Funil**. Para mudar um funil que já existe, use **Registros > CRM > Funis de Venda**.

![Tela de criação do funil, com o nome, o tipo, as etapas e os acessos](/img/manual/negocios/criar-funil.jpg)

<ListaCard>

1. Dê um **Nome do Funil** e marque o **Tipo** Vendas.
2. Em **Etapas do Funil**, ajuste o nome e a cor de cada etapa. Use **Nova Etapa** para acrescentar e **Excluir Etapa** para tirar.
3. Em **Acessos**, escolha quem usa o funil: **Usuários**, **Autorizações** (perfis) ou **Unidades organizacionais**. Deixe em branco para liberar a todos.
4. Salve.

</ListaCard>

<ListaCard
  titulo="As opções do funil"
  items={[
    { titulo: 'Possui valor recorrente?', desc: 'Mostra o campo de valor recorrente no negócio, para mensalidades e contratos.' },
    { titulo: 'Probabilidade de negócio', desc: 'Usa a probabilidade de cada etapa para estimar o valor esperado do funil.' },
    { titulo: 'Avisar estagnados', desc: 'Em cada etapa, marca o negócio que ficou parado mais dias que o limite.' },
  ]}
/>

## Dúvidas frequentes

<ListaCard
  items={[
    { titulo: 'Um negócio sumiu do Kanban.', desc: 'Ele foi marcado como Ganho ou Perdido, ou está em outro funil. Use os Filtros para ver os encerrados.' },
    { titulo: 'Não vejo um funil no seletor.', desc: 'O funil pode ter acesso restrito a alguns usuários, perfis ou unidades. Peça a liberação ao administrador.' },
    { titulo: 'A atividade ficou Atrasada.', desc: 'A data final passou e ela não foi concluída. Conclua ou mude a data.' },
  ]}
/>
