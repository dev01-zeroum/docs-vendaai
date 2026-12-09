import React from 'react';
import Link from '@docusaurus/Link';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Icon from '@site/src/components/shared/Icon';
import ProdutoLogo from '@site/src/components/produtos/ProdutoLogo';
import produtos from '@site/src/produtos';
import {FcCanais, StatusAtendimento} from '@site/src/components/fale-conosco/FaleConosco';

// Prévia do Fale Conosco no fim da home: os três caminhos de contato.
const CONTATO = [
  {
    icon: 'support',
    titulo: 'Suporte',
    desc: 'Dúvida de uso, configuração ou algo que não está funcionando? Chamado, WhatsApp ou e-mail.',
    ctaLabel: 'Falar com o suporte',
    href: '/fale-conosco/duvidas',
  },
  {
    icon: 'bulb',
    titulo: 'Sugestões',
    desc: 'Tem uma ideia de melhoria? A gente lê tudo e prioriza as mais pedidas.',
    ctaLabel: 'Enviar sugestão',
    href: '/fale-conosco/duvidas#sugestoes',
  },
  {
    icon: 'briefcase',
    titulo: 'Comercial',
    desc: 'Pra contratar um produto, novos recursos ou indicar uma empresa.',
    ctaLabel: 'Falar com o comercial',
    href: '/fale-conosco/comercial',
  },
];

// Conteúdo da página inicial (docs/home.mdx). Fica numa página de docs, e
// não em src/pages, para ter o menu lateral com os produtos. As cores de
// cada card vêm de `cores` em src/produtos.js.
export default function HomeZeroum() {
  return (
    <div className="zx-home">
      <section className="zx-hero">
        <ThemedImage
          className="zx-hero__marca"
          data-nozoom
          alt="ZEROUM Software House"
          sources={{
            light: useBaseUrl('/img/zeroum-logo.png'),
            dark: useBaseUrl('/img/zeroum-logo-branco.png'),
          }}
        />
        <p className="zx-eyebrow">Documentação oficial</p>
        <h1 className="zx-hero__titulo">
          Tudo sobre os produtos <span className="zx-hero__destaque">ZEROUM</span>
        </h1>
        <p className="zx-hero__lead">
          Manuais, novidades e suporte num lugar só. Escolha o produto que você usa e
          comece por ali.
        </p>
      </section>

      <section className="zx-produtos" aria-label="Produtos">
        {produtos.map((p) => (
          <Link
            key={p.id}
            to={p.rota}
            className={`zx-produto zx-produto--${p.id}`}
            style={{'--zx-c1': p.cores[0], '--zx-c2': p.cores[1]}}
          >
            <div className="zx-produto__topo">
              <h2 className="zx-produto__nome">
                <ProdutoLogo produto={p} altura={30} />
              </h2>
            </div>
            <div className="zx-produto__corpo">
              <p className="zx-produto__tipo">{p.tipo}</p>
              <p className="zx-produto__desc">{p.descricao}</p>
              {p.status && <span className="zx-produto__status">{p.status}</span>}
              <span className="zx-produto__abrir">
                {p.status ? 'Conhecer o produto' : 'Abrir documentação'}
                <Icon name="arrow" size={16} />
              </span>
            </div>
          </Link>
        ))}
      </section>

      <section className="page-section zx-fale" aria-labelledby="zx-fale-titulo">
        <header className="page-section__header">
          <p className="page-section__eyebrow">Fale Conosco</p>
          <h2 className="page-section__title" id="zx-fale-titulo">
            Precisa de ajuda?
          </h2>
          <StatusAtendimento />
        </header>
        <FcCanais canais={CONTATO} />
      </section>

      <p className="zx-dica">
        <Icon name="search" size={16} />
        Procurando algo específico? Use a busca no topo da página ou tecle <kbd>
          Ctrl
        </kbd>{' '}
        + <kbd>K</kbd>.
      </p>
    </div>
  );
}
