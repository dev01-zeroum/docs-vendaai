import React, {useState} from 'react';

// ============================================================
// PrintPontos — print com pontos numerados que explicam a tela
// ------------------------------------------------------------
// Em vez de "o botão no canto superior direito...", um ponto em
// cima do próprio botão: passar o mouse (ou tocar) mostra o que ele
// faz. A mesma explicação vem numerada embaixo do print, para quem
// lê no celular ou no PDF.
//
// Uso:
//   import PrintPontos from '@site/src/components/shared/PrintPontos';
//   <PrintPontos
//     src="https://..." alt="Planejamento da rota"
//     pontos={[{x: 61.5, y: 32.4, titulo: 'Sugerir rota', texto: '...'}]}
//   />
// x e y são a posição do ponto em % da largura e da altura do print.
// ============================================================
export default function PrintPontos({src, alt, pontos = []}) {
  const [ativo, setAtivo] = useState(null);

  return (
    <figure className="print-pontos">
      <div className="print-pontos__tela">
        <img src={src} alt={alt} loading="lazy" decoding="async" />
        {pontos.map((p, i) => {
          // Perto das bordas o balão abre para dentro da imagem.
          const lado = p.x < 25 ? 'esq' : p.x > 75 ? 'dir' : 'meio';
          // Perto do topo, abre para baixo (senão sairia da imagem).
          const baixo = p.y < 35 ? ' print-pontos__ponto--baixo' : '';
          const aberto = ativo === i;
          return (
            <button
              key={p.titulo}
              type="button"
              className={`print-pontos__ponto print-pontos__ponto--${lado}${baixo}${
                aberto ? ' print-pontos__ponto--aberto' : ''
              }`}
              style={{left: `${p.x}%`, top: `${p.y}%`, '--ponto-i': i}}
              aria-expanded={aberto}
              aria-label={`${i + 1}. ${p.titulo}`}
              onClick={() => setAtivo(aberto ? null : i)}
              onBlur={() => setAtivo((atual) => (atual === i ? null : atual))}
            >
              <span aria-hidden="true">{i + 1}</span>
              <span className="print-pontos__balao" role="tooltip">
                <strong>{p.titulo}</strong>
                {p.texto}
              </span>
            </button>
          );
        })}
      </div>
      <figcaption>
        {alt && <span className="print-pontos__legenda">{alt}</span>}
        <ol className="print-pontos__lista">
          {pontos.map((p) => (
            <li key={p.titulo}>
              <strong>{p.titulo}</strong> – {p.texto}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
