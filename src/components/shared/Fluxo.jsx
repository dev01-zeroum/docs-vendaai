import React from 'react';
import Icon from '@site/src/components/shared/Icon';

// ============================================================
// Fluxo — diagrama de etapas ligadas por setas (SVG)
// ------------------------------------------------------------
// Para quando o texto descreve uma sequência ("primeiro cadastra,
// depois planeja, publica..."): o desenho mostra a ordem de uma vez.
// Na horizontal no desktop, na vertical no celular. As setas se
// desenham quando o diagrama entra na tela (movimento.js/.css).
//
// Uso:
//   import Fluxo from '@site/src/components/shared/Fluxo';
//   <Fluxo
//     titulo="Ciclo da rota"
//     passos={[
//       {icone: 'users', titulo: 'Cadastro', texto: 'Regras do vendedor e do cliente', onde: 'Registros > Vendedores'},
//       {icone: 'map', titulo: 'Planejamento', texto: '...', status: 'Rascunho'},
//     ]}
//   />
// `icone` é um nome do Icon.jsx; `onde` (menu) e `status` são opcionais.
// ============================================================
export default function Fluxo({titulo, passos = []}) {
  return (
    <figure className="fluxo">
      <ol className="fluxo__passos">
        {passos.map((p, i) => (
          <li key={p.titulo} className="fluxo__passo" style={{'--fluxo-i': i}}>
            <div className="fluxo__cartao">
              <span className="fluxo__icone" aria-hidden="true">
                {p.icone ? <Icon name={p.icone} size={20} /> : i + 1}
              </span>
              <p className="fluxo__titulo">{p.titulo}</p>
              {p.texto && <p className="fluxo__texto">{p.texto}</p>}
              {p.onde && <p className="fluxo__onde">{p.onde}</p>}
              {p.status && <span className="fluxo__status">{p.status}</span>}
            </div>
            {i < passos.length - 1 && <Seta />}
          </li>
        ))}
      </ol>
      {titulo && <figcaption className="fluxo__legenda">{titulo}</figcaption>}
    </figure>
  );
}

function Seta() {
  return (
    <svg className="fluxo__seta" viewBox="0 0 40 16" aria-hidden="true">
      <path className="fluxo__seta-linha" d="M2 8 H34" pathLength="1" />
      <path className="fluxo__seta-ponta" d="M29 3 L35 8 L29 13" pathLength="1" />
    </svg>
  );
}
