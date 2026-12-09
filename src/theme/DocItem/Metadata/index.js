import React from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

// Card de prévia (WhatsApp, Teams, redes) do produto da página: cada
// manual mostra o logo do seu produto. A pasta do doc decide o produto;
// o resto (home, Fale Conosco) fica com o card da ZEROUM, que é o
// `image` do docusaurus.config.js. Um `image:` no front matter ainda
// vale por cima. Artes em static/img/og/, 1200x630.
const CARD_POR_PASTA = {
  index: 'vendaai',
  manual: 'vendaai',
  'manual-tecnico': 'vendaai',
  boletim: 'vendaai',
  seubi: 'seubi',
  zumdesk: 'zumdesk',
  'manual-dosan': 'dosan',
  'manual-tecnico-dosan': 'dosan',
};

export default function DocItemMetadata() {
  const {metadata, frontMatter, assets} = useDoc();
  const card = CARD_POR_PASTA[metadata.id.split('/')[0]];
  return (
    <PageMetadata
      title={metadata.title}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image ?? (card && `img/og/${card}.jpg`)}
    />
  );
}
