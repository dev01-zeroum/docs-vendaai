import React, {useEffect, useState} from 'react';
import DocHeader from '@site/src/components/shared/DocHeader';

// Cabeçalho das edições do Boletim. O visual vem do DocHeader —
// o mesmo usado pelas páginas do Manual.
export default function BoletimHeader({dataPublicacao, children}) {
  return (
    <DocHeader
      titulo="Atualizações ZEROUM"
      subtitulo={
        dataPublicacao && (
          <>
            Publicado em {dataPublicacao}
            <ResumoBoletim />
          </>
        )
      }
      label="Objetivo desta edição"
    >
      {children}
    </DocHeader>
  );
}

// "· 2 melhorias padrão · 2 recursos modulados", contando de zero.
// Os números saem dos <Selo> da própria página, então não há o que
// atualizar à mão quando uma edição ganha ou perde um item. Só existe
// no navegador (a contagem lê o DOM); no HTML do servidor não aparece.
function ResumoBoletim() {
  const [totais, setTotais] = useState(null);

  useEffect(() => {
    const pagina = document.querySelector('.theme-doc-markdown');
    if (!pagina) return;
    setTotais({
      padrao: pagina.querySelectorAll('.selo--padrao').length,
      modulado: pagina.querySelectorAll('.selo--modulado').length,
    });
  }, []);

  if (!totais) return null;
  return (
    <>
      {totais.padrao > 0 && (
        <span className="resumo-boletim">
          {' · '}
          <Contador ate={totais.padrao} />{' '}
          {totais.padrao === 1 ? 'melhoria padrão' : 'melhorias padrão'}
        </span>
      )}
      {totais.modulado > 0 && (
        <span className="resumo-boletim">
          {' · '}
          <Contador ate={totais.modulado} />{' '}
          {totais.modulado === 1 ? 'recurso modulado' : 'recursos modulados'}
        </span>
      )}
    </>
  );
}

function Contador({ate, duracao = 900}) {
  const [valor, setValor] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValor(ate);
      return undefined;
    }
    let quadro;
    const inicio = performance.now();
    const passo = (agora) => {
      const t = Math.min((agora - inicio) / duracao, 1);
      // ease-out: sobe rápido e assenta no número final
      setValor(Math.round(ate * (1 - (1 - t) ** 3)));
      if (t < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [ate, duracao]);

  return <strong className="resumo-boletim__numero">{valor}</strong>;
}
