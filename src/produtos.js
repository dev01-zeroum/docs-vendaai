// Os produtos da ZEROUM, usados pela home (HomeZeroum.jsx). `logo` e
// `logoBranco` são o logo completo (tema claro e escuro); o Dosan não tem
// logo completo e aparece com o ícone e o nome. `cores` são as do logo
// (a primeira tinge o card e a página Sobre) e `status`, quando há, vira um selo.
module.exports = [
  {
    id: 'vendaai',
    cores: ['#7CBFFE', '#BF9DFA'],
    nome: 'VendaAI',
    tipo: 'Vendas B2B e B2C',
    descricao:
      'Portal de vendas para representantes, distribuidores e clientes: catálogo, pedidos, CRM e agenda.',
    rota: '/vendaai',
    logo: '/img/produtos/vendaai-logo.svg',
    logoBranco: '/img/produtos/vendaai-logo-branco.svg',
  },
  {
    id: 'seubi',
    cores: ['#8F8DF7', '#B6B5FB'],
    status: 'Documentação em desenvolvimento',
    nome: 'SeuBI',
    tipo: 'Business Intelligence',
    descricao:
      'Painéis de indicadores com os dados do ERP e do VendaAI, no navegador e no celular.',
    rota: '/seubi',
    logo: '/img/produtos/seubi-logo.svg',
    logoBranco: '/img/produtos/seubi-logo-branco.svg',
  },
  {
    id: 'zumdesk',
    cores: ['#2C86F2', '#5FA9FF'],
    nome: 'Zumdesk',
    tipo: 'Central de atendimento',
    descricao:
      'Chamados, SAC, SLA e projetos num só lugar, para a equipe e para o cliente.',
    rota: '/zumdesk',
    logo: '/img/produtos/zumdesk-logo.svg',
    logoBranco: '/img/produtos/zumdesk-logo-branco.svg',
  },
  {
    id: 'dosan',
    cores: ['#1C8DB8', '#05324A'],
    nome: 'Dosan',
    tipo: 'Gestão de entregas',
    descricao: 'Entregas, coletas e roteirização, integradas aos e-commerces e ao ERP.',
    rota: '/manual-dosan',
    icone: '/img/produtos/dosan.png',
  },
];
