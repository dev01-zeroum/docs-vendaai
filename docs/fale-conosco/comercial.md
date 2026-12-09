---
title: 'Comercial'
description: 'Fale com o comercial da ZEROUM: conheça VendaAI, SeuBI, Zumdesk e Dosan, contrate recursos ou indique uma empresa.'
hide_table_of_contents: true
hide_title: true
---

import {FcHero, FcBotao, FcSecao, ProdutosVitrine, Indique, FcCta, mailto} from '@site/src/components/fale-conosco/FaleConosco';
import ServicosCards from '@site/src/components/comercial/ServicosCards';
import Fluxo from '@site/src/components/shared/Fluxo';
import OutrosCanais from '@site/src/components/shared/OutrosCanais';

export const falar = mailto('contato@itzeroum.com.br', 'Quero falar com o comercial');

<FcHero
  eyebrow="Comercial ZEROUM"
  titulo="Tecnologia que faz a sua operação"
  destaque="vender e entregar mais"
  lead="Vendas, indicadores, atendimento e entregas, integrados ao seu ERP. Conte o seu cenário e a gente mostra o caminho."
>
  <FcBotao to={falar} icon="mail">Falar com o comercial</FcBotao>
  <FcBotao to="#indique" secundario>Indicar uma empresa</FcBotao>
</FcHero>

<FcSecao
  eyebrow="Produtos"
  titulo="Escolha por onde começar"
  lead="Cada produto resolve uma parte da operação e todos conversam entre si. Clique em “Quero conhecer” e o e-mail já sai com o assunto certo."
>
  <ProdutosVitrine />
</FcSecao>

<ServicosCards />

<FcSecao eyebrow="Sem complicação" titulo="Como funciona">
  <Fluxo
    passos={[
      {icone: 'chat', titulo: 'Conversa', texto: 'Você conta o cenário e o que quer resolver'},
      {icone: 'gauge', titulo: 'Demonstração', texto: 'Mostramos o produto na prática'},
      {icone: 'clipboard', titulo: 'Proposta', texto: 'Sob medida pro seu momento'},
      {icone: 'check', titulo: 'Implantação', texto: 'Com acompanhamento da nossa equipe'},
    ]}
  />
</FcSecao>

<Indique />

<FcCta
  titulo="Vamos conversar?"
  desc="Responda com calma: diga o que a sua empresa faz e o que quer melhorar. A equipe comercial retorna no horário de atendimento."
>
  <FcBotao to={falar} icon="mail">{'contato@itzeroum.com.br'}</FcBotao>
  <FcBotao to="https://itzeroum.com.br/" icon="globe" secundario>Site oficial</FcBotao>
</FcCta>

<OutrosCanais
  titulo="Não é com o comercial?"
  canais={[
    {
      to: '/fale-conosco/duvidas',
      icon: 'support',
      titulo: 'Suporte técnico',
      desc: 'Dúvidas de uso, configurações ou habilitação de melhorias padrão.',
    },
    {
      to: '/fale-conosco/duvidas#sugestoes',
      icon: 'bulb',
      titulo: 'Sugestões',
      desc: 'Tem uma ideia de melhoria? A gente lê tudo e prioriza as mais pedidas.',
    },
  ]}
/>
