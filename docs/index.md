---
title: 'VendaAI'
slug: /vendaai
hide_title: true
hide_table_of_contents: true
pagination_prev: null
description: 'VendaAI: atualizações, manual de uso e canais de atendimento do portal de vendas B2B e B2C da ZEROUM.'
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
        {label: 'Acessando o VendaAI', to: '/manual/acessandovendaai'},
        {label: 'Vendas', to: '/manual/vendas'},
        {label: 'Clientes', to: '/manual/clientes'},
      ],
    },
    {
      icon: 'support',
      titulo: 'Fale Conosco',
      desc: 'Suporte, sugestões de melhoria e contato com o comercial.',
      to: '/fale-conosco/duvidas',
      links: [
        {label: 'Suporte e dúvidas de uso', to: '/fale-conosco/duvidas'},
        {label: 'Sugestões', to: '/fale-conosco/sugestoes'},
        {label: 'Comercial', to: '/fale-conosco/comercial'},
      ],
    },
  ]}
/>
