import React, {useState} from 'react';

// ============================================================
// AntesDepois — compara duas telas arrastando um divisor
// ------------------------------------------------------------
// Para melhorias visuais no boletim: a mesma tela antes e depois,
// sobrepostas. Arrastar (ou usar as setas do teclado) revela uma
// ou outra. As duas imagens precisam ter o mesmo tamanho e
// enquadramento, senão a comparação não fecha.
//
// Uso:
//   import AntesDepois from '@site/src/components/shared/AntesDepois';
//   <AntesDepois antes="/img/x-antes.jpg" depois="/img/x-depois.jpg"
//     alt="Tela de login" />
// ============================================================
export default function AntesDepois({antes, depois, alt, rotulos = ['Antes', 'Depois']}) {
  const [pos, setPos] = useState(50);

  return (
    <figure className="antes-depois" style={{'--divisor': `${pos}%`}}>
      <div className="antes-depois__tela">
        <img src={antes} alt={`${alt} – ${rotulos[0].toLowerCase()}`} data-nozoom />
        <img
          className="antes-depois__depois"
          src={depois}
          alt={`${alt} – ${rotulos[1].toLowerCase()}`}
          data-nozoom
        />
        <span className="antes-depois__rotulo antes-depois__rotulo--antes">
          {rotulos[0]}
        </span>
        <span className="antes-depois__rotulo antes-depois__rotulo--depois">
          {rotulos[1]}
        </span>
        <span className="antes-depois__linha" aria-hidden="true">
          <span className="antes-depois__alca" />
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Comparar ${rotulos[0].toLowerCase()} e ${rotulos[1].toLowerCase()}`}
        />
      </div>
      {alt && <figcaption>{alt}</figcaption>}
    </figure>
  );
}
