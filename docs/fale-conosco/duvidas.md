---
sidebar_position: 1
title: 'Fale Conosco'
description: 'Suporte dos produtos ZEROUM: abrir chamado, WhatsApp, e-mail e envio de sugestões de melhoria.'
hide_table_of_contents: true
hide_title: true
---

import {FcHero, FcBotao, StatusAtendimento, FcCanais, FcSecao, AutoAjuda, mailto} from '@site/src/components/fale-conosco/FaleConosco';
import Fluxo from '@site/src/components/shared/Fluxo';
import OutrosCanais from '@site/src/components/shared/OutrosCanais';

export const sugestao = mailto('contato@itzeroum.com.br', 'Sugestão de melhoria', 'Produto:\nO que eu gostaria:\nPor que ajudaria no meu dia a dia:\n');

<FcHero
  eyebrow="Suporte ZEROUM"
  titulo="Como podemos"
  destaque="te ajudar?"
  lead="Dúvida de uso, configuração ou algo que não está funcionando? Fale com quem conhece o sistema por dentro. Escolha o canal abaixo."
>
  <StatusAtendimento />
</FcHero>

<FcSecao
  eyebrow="Canais de atendimento"
  titulo="Escolha o melhor canal pra você"
  lead="Cada canal atende um tipo de demanda. Use o que faz mais sentido pro seu caso."
>
  <FcCanais
    canais={[
      {
        icon: 'ticket',
        titulo: 'Abrir chamado',
        desc: 'Pra problemas técnicos, configurações ou habilitação de melhorias padrão. Você acompanha tudo pelo portal.',
        ctaLabel: 'Abrir chamado',
        href: 'https://zeroum.zumdesk.com.br',
      },
      {
        icon: 'chat',
        titulo: 'WhatsApp',
        desc: 'Pra atendimento direto e mais imediato pelo nosso WhatsApp oficial.',
        ctaLabel: 'Conversar no WhatsApp',
        href: 'https://wa.me/5511974384612',
      },
      {
        icon: 'mail',
        titulo: 'E-mail',
        desc: 'Pra dúvidas pontuais ou quando preferir um registro escrito da conversa.',
        ctaLabel: 'Enviar e-mail',
        href: 'mailto:suporte@vendaai.com.br',
      },
    ]}
  />
</FcSecao>

<FcSecao
  eyebrow="Resolva em minutos"
  titulo="A resposta pode já estar no manual"
  lead="Cada produto tem o passo a passo das telas. Dá uma olhada antes de abrir o chamado: às vezes é mais rápido."
>
  <AutoAjuda />
</FcSecao>

<FcSecao
  id="sugestoes"
  eyebrow="Sugestões"
  titulo="Tem uma ideia de melhoria?"
  lead="Os produtos ZEROUM evoluem com quem usa no dia a dia. Conta pra gente o que faria diferença na sua rotina."
>
  <Fluxo
    passos={[
      {icone: 'bulb', titulo: 'Você sugere', texto: 'Conta o que quer e por que ajudaria'},
      {icone: 'search', titulo: 'A gente avalia', texto: 'Entende o cenário e o impacto'},
      {icone: 'target', titulo: 'Entra no roadmap', texto: 'As mais pedidas ganham prioridade'},
      {icone: 'bell', titulo: 'Vira novidade', texto: 'Chega nas Atualizações do produto'},
    ]}
  />
  <div className="fc-centro">
    <FcBotao to={sugestao} icon="bulb">Enviar sugestão</FcBotao>
  </div>
</FcSecao>

<OutrosCanais
  titulo="Quer contratar ou indicar?"
  canais={[
    {
      to: '/fale-conosco/comercial',
      icon: 'briefcase',
      titulo: 'Comercial',
      desc: 'Pra contratar um produto, novos recursos, montar um pacote sob medida ou indicar uma empresa.',
    },
  ]}
/>
