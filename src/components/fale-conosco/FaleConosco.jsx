import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Icon from '@site/src/components/shared/Icon';
import ProdutoLogo from '@site/src/components/produtos/ProdutoLogo';
import produtos from '@site/src/produtos';

// ============================================================
// Fale Conosco — peças das páginas docs/fale-conosco/*
// ------------------------------------------------------------
// Valem para todos os produtos (a seção fica fora deles no menu).
// Estilos em src/css/fale-conosco.css (.fc-*); a entrada ao rolar
// vem do movimento.js, que já lista os seletores .fc-*.
// ============================================================

export const EMAIL_COMERCIAL = 'contato@itzeroum.com.br';

export function mailto(email, assunto, corpo) {
  const params = [];
  if (assunto) params.push(`subject=${encodeURIComponent(assunto)}`);
  if (corpo) params.push(`body=${encodeURIComponent(corpo)}`);
  return `mailto:${email}${params.length ? `?${params.join('&')}` : ''}`;
}

// ----- Abertura da página -----
// `destaque` sai na cor de destaque ao fim do título; `children` são botões ou
// o status do atendimento.
export function FcHero({eyebrow, titulo, destaque, lead, children}) {
  return (
    <header className="fc-hero">
      <p className="fc-hero__eyebrow">{eyebrow}</p>
      <h1 className="fc-hero__titulo">
        {titulo} {destaque && <span className="fc-degrade">{destaque}</span>}
      </h1>
      {lead && <p className="fc-hero__lead">{lead}</p>}
      {children && <div className="fc-hero__acoes">{children}</div>}
    </header>
  );
}

export function FcBotao({to, icon, children, secundario}) {
  return (
    <Link to={to} className={`fc-botao${secundario ? ' fc-botao--secundario' : ''}`}>
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
      {!secundario && (
        <span className="fc-botao__seta">
          <Icon name="arrow" size={16} />
        </span>
      )}
    </Link>
  );
}

// ----- Status do atendimento (seg a sex, 8h às 18h, horário de Brasília) -----
// No servidor sai só o horário; o "agora" é calculado no navegador.
function atendendoAgora() {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const dia = partes.find((p) => p.type === 'weekday').value;
  const hora = Number(partes.find((p) => p.type === 'hour').value);
  return !['Sat', 'Sun'].includes(dia) && hora >= 8 && hora < 18;
}

export function StatusAtendimento() {
  const [aberto, setAberto] = useState(null);
  useEffect(() => {
    setAberto(atendendoAgora());
    const t = setInterval(() => setAberto(atendendoAgora()), 60000);
    return () => clearInterval(t);
  }, []);

  const estado =
    aberto === null ? '' : aberto ? ' fc-status--aberto' : ' fc-status--fechado';
  return (
    <div className={`fc-status${estado}`} role="note">
      <span className="fc-status__ponto" aria-hidden="true" />
      <span>
        {aberto === true && <strong>Atendendo agora · </strong>}
        {aberto === false && <strong>Fora do horário · </strong>}
        Segunda a sexta, das <strong>8h às 18h</strong>
        {aberto === false && '. Deixe seu chamado e retornamos no próximo atendimento.'}
      </span>
    </div>
  );
}

// ----- Cards de canal: o card inteiro é o link -----
// `cor` tinge o ícone e o brilho do card (ex.: '#25d366').
export function FcCanais({canais}) {
  return (
    <div className="fc-canais">
      {canais.map((c) => (
        <Link
          key={c.titulo}
          to={c.href}
          className="fc-canal"
          style={c.cor ? {'--fc-cor': c.cor} : undefined}
        >
          {c.selo && <span className="fc-canal__selo">{c.selo}</span>}
          <span className="fc-canal__icone">
            <Icon name={c.icon} size={26} />
          </span>
          <h3 className="fc-canal__titulo">{c.titulo}</h3>
          <p className="fc-canal__desc">{c.desc}</p>
          <span className="fc-canal__cta">
            {c.ctaLabel}
            <Icon name="arrow" size={16} />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function FcSecao({eyebrow, titulo, lead, id, children}) {
  // Âncora vinda de componente: registrada para o build não acusar link quebrado.
  const links = useBrokenLinks();
  if (id) links.collectAnchor(id);
  return (
    <section className="page-section fc-secao" id={id}>
      <header className="page-section__header">
        {eyebrow && <p className="page-section__eyebrow">{eyebrow}</p>}
        <h2 className="page-section__title">{titulo}</h2>
        {lead && <p className="page-section__lead">{lead}</p>}
      </header>
      {children}
    </section>
  );
}

// ----- Atalho para os manuais antes de abrir chamado -----
export function AutoAjuda() {
  return (
    <div className="fc-ajuda">
      {produtos.map((p) => (
        <Link
          key={p.id}
          to={p.rota}
          className="fc-ajuda__item"
          style={{'--zx-c1': p.cores[0], '--zx-c2': p.cores[1]}}
        >
          <ProdutoLogo produto={p} altura={24} />
          <span className="fc-ajuda__tipo">{p.tipo}</span>
          <span className="fc-ajuda__abrir">
            Ver manual <Icon name="arrow" size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}

// ----- Vitrine de produtos do comercial -----
export function ProdutosVitrine() {
  return (
    <div className="fc-vitrine">
      {produtos.map((p) => (
        <article
          key={p.id}
          className={`fc-produto fc-produto--${p.id}`}
          style={{'--zx-c1': p.cores[0], '--zx-c2': p.cores[1]}}
        >
          <div className="fc-produto__topo">
            <ProdutoLogo produto={p} altura={30} />
          </div>
          <p className="fc-produto__tipo">{p.tipo}</p>
          <p className="fc-produto__desc">{p.descricao}</p>
          <div className="fc-produto__acoes">
            <Link
              to={mailto(EMAIL_COMERCIAL, `Quero conhecer o ${p.nome}`)}
              className="fc-produto__quero"
            >
              Quero conhecer
              <Icon name="arrow" size={16} />
            </Link>
            <Link to={p.rota} className="fc-produto__doc">
              Documentação
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

// ----- Indicação -----
const CORPO_INDICACAO = [
  'Olá! Quero indicar uma empresa para a ZEROUM.',
  '',
  'Empresa indicada:',
  'Nome do contato:',
  'Telefone ou e-mail do contato:',
  'Produto de interesse (VendaAI, SeuBI, Zumdesk, Dosan):',
  'O que a empresa precisa:',
  '',
  'Quem está indicando:',
].join('\n');

export function Indique() {
  // O id vem de um componente: avisa o build que a âncora #indique existe.
  useBrokenLinks().collectAnchor('indique');
  return (
    <section className="fc-indique" id="indique">
      <div className="fc-indique__inner">
        <span className="fc-indique__icone" aria-hidden="true">
          <Icon name="users" size={28} />
        </span>
        <div className="fc-indique__texto">
          <p className="fc-indique__eyebrow">Indique a ZEROUM</p>
          <h2 className="fc-indique__titulo">
            Conhece uma empresa que <span className="fc-degrade">precisa disso</span>?
          </h2>
          <p className="fc-indique__desc">
            Se você já usa um produto ZEROUM e conhece um distribuidor, uma indústria ou
            um parceiro que passa pelos mesmos desafios, apresente a gente. O e-mail já
            vem com um roteiro: é só preencher e enviar.
          </p>
        </div>
        <FcBotao
          to={mailto(EMAIL_COMERCIAL, 'Indicação de empresa', CORPO_INDICACAO)}
          icon="mail"
        >
          Fazer uma indicação
        </FcBotao>
      </div>
    </section>
  );
}

// ----- Faixa final de chamada -----
export function FcCta({titulo, desc, children}) {
  return (
    <section className="fc-cta">
      <h2 className="fc-cta__titulo">{titulo}</h2>
      {desc && <p className="fc-cta__desc">{desc}</p>}
      <div className="fc-hero__acoes">{children}</div>
    </section>
  );
}
