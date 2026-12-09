import React from 'react';
import BotaoImprimir from '@site/src/components/shared/BotaoImprimir';
import ProdutoLogo from '@site/src/components/produtos/ProdutoLogo';

// ============================================================
// BoasVindas — abertura da home de cada produto
// ------------------------------------------------------------
// Centralizado e sem caixa: "Boas-vindas à documentação do", o logo
// animado em destaque, o tipo do produto e um resumo, sobre um brilho
// suave na cor do produto. O logo é o <h1> (o nome vai no aria-label).
// Usado pelo ProdutoInicio (VendaAI) e pelo ProdutoSobre (Zumdesk,
// SeuBI, Dosan). Estilos em produtos.css (.zx-bv).
// ============================================================
export default function BoasVindas({produto: p, titulo, resumo, imprimir, children}) {
  return (
    <header className={`zx-bv zx-bv--${p.id}`}>
      {imprimir && (
        <div className="zx-bv__imprimir">
          <BotaoImprimir />
        </div>
      )}
      <p className="zx-bv__ola">Boas-vindas à documentação do</p>
      <h1 className="zx-bv__marca" aria-label={titulo || p.nome}>
        <ProdutoLogo produto={p} altura={72} animado />
      </h1>
      <div className="zx-bv__selos">
        <span className="zx-bv__tipo">{p.tipo}</span>
        {p.status && <span className="zx-bv__status">{p.status}</span>}
      </div>
      {resumo && <p className="zx-bv__resumo">{resumo}</p>}
      {children && <div className="zx-bv__texto">{children}</div>}
    </header>
  );
}
