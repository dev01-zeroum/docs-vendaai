import React from 'react';
import Link from '@docusaurus/Link';

// Footer customizado (swizzle de @theme/Footer).
// Uma linha só: copyright à esquerda, links em texto à direita.
// Ícones de traço, herdam a cor via currentColor.
// Estilos: .footer-x*  ·  Conteúdo: array LINKS abaixo.

const ICONES = {
  chamado: (
    <>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </>
  ),
  whatsapp: (
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  ),
  email: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 5L2 7" />
    </>
  ),
  comercial: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  sugestoes: (
    <>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5.76.76 1.23 1.52 1.41 2.5" />
    </>
  ),
  atualizacao: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </>
  ),
};

function Icone({nome}) {
  return (
    <svg
      className={`footer-x__ico icone icone--${nome}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONES[nome]}
    </svg>
  );
}

const LINKS = [
  {icone: 'chamado', label: 'Abrir chamado', href: 'https://zeroum.zumdesk.com.br'},
  {icone: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/5511974384612'},
  {icone: 'email', label: 'E-mail', href: 'mailto:suporte@vendaai.com.br'},
  {icone: 'comercial', label: 'Comercial', to: '/fale-conosco/comercial'},
  {icone: 'sugestoes', label: 'Sugestões', to: '/fale-conosco/duvidas#sugestoes'},
  {
    icone: 'atualizacao',
    label: 'Última atualização',
    to: '/boletim/atualizacoes-08-2026',
  },
];

export default function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="footer-x">
      <div className="footer-x__inner">
        <p className="footer-x__copyright">© {ano} ZEROUM Software House</p>
        <nav className="footer-x__links" aria-label="Rodapé">
          {LINKS.map(({icone, label, href, to}) => (
            <Link key={label} className="footer-x__link" {...(href ? {href} : {to})}>
              <Icone nome={icone} />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
