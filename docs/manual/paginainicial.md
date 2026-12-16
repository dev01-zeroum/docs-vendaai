---
title: 'Página Inicial'
description: 'A Página Inicial do VendaAI: atalhos, comunicados da empresa, aprovações pendentes, atividades do dia e como publicar um comunicado.'
hide_title: true
---

import ManualHeader from '@site/src/components/manual/ManualHeader';
import ListaCard from '@site/src/components/shared/ListaCard';

<ManualHeader
  titulo="Página Inicial"
  resumo="O resumo do seu dia e os comunicados da empresa.">

A **Página Inicial** é a primeira tela depois do login. Ela mostra atalhos, os comunicados da empresa e o que precisa da sua atenção hoje.

</ManualHeader>

## O que aparece na tela

![Página Inicial com atalhos, comunicados, aprovações pendentes e atividades do dia](/img/manual/inicio/pagina-inicial.jpg)

<ListaCard
  items={[
    { titulo: 'Atalhos', desc: 'Novo Pedido, Novo Cliente, Novo Negócio, Nova Atividade e as telas mais usadas. Cada atalho só aparece para quem tem acesso à tela.' },
    { titulo: 'Comunicados (centro)', desc: 'Campanhas, avisos e vídeos que a empresa publica. Cada comunicado tem perfil e período de exibição.' },
    { titulo: 'Aguardando Aprovação', desc: 'Os pedidos bloqueados que esperam a sua aprovação. Clique em "Ver todas as análises" para abrir a Análise de Pedidos. Aparece para quem aprova pedidos.' },
    { titulo: 'Títulos atrasados', desc: 'Os títulos vencidos dos seus clientes. Aparece quando a empresa usa a consulta de títulos.' },
    { titulo: 'Atividades do Dia', desc: 'As ligações, visitas e reuniões marcadas para hoje, com a situação de cada uma: Aguardando, Atrasado ou Finalizado.' },
    { titulo: 'Últimas Atualizações', desc: 'O que acabou de acontecer nos pedidos: criação, envio ao ERP, mudança de status.' },
  ]}
/>

## Publicar um comunicado

Quem tem permissão para gerenciar conteúdos vê o botão **Configurações** no canto superior direito. Ele abre a lista de **Conteúdos**.

![Lista de Conteúdos, com o botão Criar novo conteúdo](/img/manual/inicio/conteudos.jpg)

<ListaCard>

1. Clique em **Configurações** e depois em **Criar novo conteúdo**.
2. Dê um **Nome** ao conteúdo. O nome só aparece na lista, não na Página Inicial.
3. Escolha o **Perfil** que vai ver o conteúdo: **Vendedor**, **Cliente** ou **Ambos**.
4. Monte o **Conteúdo** no editor: texto, imagem, link, tabela ou vídeo.
5. Preencha a **Data inicial** e a **Data final** da exibição.
6. Clique em **Salvar**.

</ListaCard>

![Formulário Criar novo conteúdo](/img/manual/inicio/criar-conteudo.jpg)

<ListaCard
  titulo="Os outros campos"
  items={[
    { titulo: 'Empresa e Filial', desc: 'Deixe em branco para mostrar a todos. Preencha para mostrar só a quem trabalha naquela empresa ou filial.' },
    { titulo: 'Ordem', desc: 'A posição do conteúdo na tela. O número menor aparece primeiro.' },
    { titulo: 'Está ativo', desc: 'Desmarque para esconder o conteúdo sem apagar.' },
  ]}
/>

## Dúvidas frequentes

<ListaCard
  items={[
    { titulo: 'Publiquei um comunicado e ele não aparece.', desc: 'Confira quatro pontos: Está ativo marcado, hoje dentro da Data inicial e da Data final, o Perfil certo e a Empresa e a Filial de quem deveria ver.' },
    { titulo: 'Não vejo o botão Configurações.', desc: 'O botão aparece só para quem tem permissão de criar, editar ou excluir conteúdos.' },
    { titulo: 'O card Aguardando Aprovação não aparece.', desc: 'Ele aparece só para quem tem permissão de aprovar pedidos.' },
  ]}
/>
