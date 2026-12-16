---
title: 'VendaAI'
slug: /vendaai
hide_title: true
hide_table_of_contents: true
pagination_prev: null
description: 'VendaAI: atualizações e manual de uso do portal de vendas B2B e B2C da ZEROUM.'
---

import ProdutoInicio from '@site/src/components/produtos/ProdutoInicio';
import EDICOES from '@site/src/edicoes';

<ProdutoInicio
  produto="vendaai"
  areas={[
    {
      icon: 'bell',
      titulo: 'Atualizações',
      desc: 'O que mudou em cada edição: melhorias padrão e novos recursos modulados.',
      to: '/vendaai/atualizacoes',
      destaque: {rotulo: `Última edição · ${EDICOES[0].periodo}`, texto: EDICOES[0].destaque, to: EDICOES[0].slug, novo: EDICOES[0].novo},
      links: [{label: 'Todas as edições', to: '/vendaai/atualizacoes'}],
    },
    {
      icon: 'book',
      titulo: 'Manual',
      desc: 'O passo a passo de cada tela, do primeiro acesso aos registros.',
      to: '/manual/sobreovendaai',
      links: [
        {label: 'Sobre o VendaAI', to: '/manual/sobreovendaai'},
        {label: 'Vendas', to: '/manual/vendas'},
        {label: 'Clientes', to: '/manual/clientes'},
        {label: 'Dashboard', to: '/manual/dashboard'},
      ],
    },
  ]}
  sobre={{
    eyebrow: 'Sobre o VendaAI',
    titulo: 'Tudo da venda num lugar só',
    texto: 'Portal B2B e B2C para representantes, distribuidores, vendedores e clientes. Do catálogo ao pedido, com CRM, agenda e indicadores, também pelo celular.',
    to: '/manual/sobreovendaai',
    ctaLabel: 'Conhecer o VendaAI',
    itens: [
      {icon: 'chart', titulo: 'Dashboard', to: '/manual/dashboard'},
      {icon: 'kanban', titulo: 'Negócios e Atividades', to: '/manual/negocios'},
      {icon: 'home', titulo: 'Página Inicial', to: '/manual/paginainicial'},
      {icon: 'book', titulo: 'Catálogo', to: '/manual/catalogo'},
      {icon: 'users', titulo: 'Clientes', to: '/manual/clientes'},
      {icon: 'cart', titulo: 'Vendas', to: '/manual/vendas'},
      {icon: 'clipboard', titulo: 'Análise de Pedidos', to: '/manual/analisepedidos'},
      {icon: 'search', titulo: 'Consultas', to: '/manual/consultas'},
    ],
  }}
/>
