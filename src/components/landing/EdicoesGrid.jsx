import React from 'react';
import Link from '@docusaurus/Link';
import Icon from '@site/src/components/shared/Icon';
import EDICOES from '@site/src/edicoes';

export default function EdicoesGrid() {
  return (
    <section className="page-section">
      <header className="page-section__header">
        <p className="page-section__eyebrow">Edições disponíveis</p>
        <h2 className="page-section__title">Todas as atualizações</h2>
      </header>

      <div className="landing-edicoes">
        {EDICOES.map((ed) => (
          <Link key={ed.slug} to={ed.slug} className="landing-edicao">
            <div className="landing-edicao__top">
              <span className="landing-edicao__periodo">{ed.periodo}</span>
              {ed.novo && <span className="landing-edicao__badge">Novo</span>}
            </div>
            <h3 className="landing-edicao__titulo">{ed.titulo}</h3>
            <p className="landing-edicao__destaque">{ed.destaque}</p>
            <span className="landing-edicao__link">
              Ver edição
              <Icon name="arrow" size={16} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
