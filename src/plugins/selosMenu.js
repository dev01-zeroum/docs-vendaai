// ============================================================
// Selos "Novo" e "Atualizado" no menu lateral
// ------------------------------------------------------------
// No build, lê o histórico do git de cada página de docs/:
//   - criada nos últimos DIAS dias            → "Novo"
//   - alterada nos últimos DIAS dias (só isso) → "Atualizado"
// O resultado vai para o globalData (permalink → selo) e o swizzle
// de @theme/DocSidebarItem/Link põe uma classe no item do menu.
//
// Página com `sem_selo: true` no front matter nunca ganha selo (ex.: a
// Página Inicial, que é a porta de entrada e não uma novidade).
//
// Commits `style:` e `chore:` não contam: formatação e ajuste visual
// não são novidade para quem lê. O deploy faz checkout com
// fetch-depth: 0, então o histórico está completo no CI.
// ============================================================
const {execFileSync} = require('node:child_process');

const DIAS = 30;
const IGNORAR = /^(style|chore)(\(.+\))?:/i;

// Uma passada só pelo log: para cada arquivo, a data do commit mais
// antigo (criação) e a do mais recente que conta.
function lerHistorico(siteDir) {
  let saida = '';
  try {
    saida = execFileSync(
      'git',
      ['log', '--format=@@%ct %s', '--name-status', '--no-renames', '--', 'docs'],
      {cwd: siteDir, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024},
    );
  } catch {
    return {};
  }

  const arquivos = {};
  let data = 0;
  let conta = true;
  for (const linha of saida.split('\n')) {
    if (linha.startsWith('@@')) {
      const espaco = linha.indexOf(' ');
      data = Number(linha.slice(2, espaco)) * 1000;
      conta = !IGNORAR.test(linha.slice(espaco + 1));
      continue;
    }
    const [status, arquivo] = linha.split('\t');
    if (!arquivo) continue;
    const a = (arquivos[arquivo] ??= {criado: 0, alterado: 0});
    // O log vem do mais novo para o mais antigo: o último "A" é a criação.
    if (status === 'A') a.criado = data;
    if (conta && !a.alterado) a.alterado = data;
  }
  return arquivos;
}

module.exports = function selosMenu(context) {
  return {
    name: 'selos-menu',
    async allContentLoaded({allContent, actions}) {
      const historico = lerHistorico(context.siteDir);
      const limite = Date.now() - DIAS * 24 * 60 * 60 * 1000;
      const selos = {};

      const docs = allContent['docusaurus-plugin-content-docs']?.default;
      for (const versao of docs?.loadedVersions ?? []) {
        for (const doc of versao.docs) {
          if (doc.frontMatter.sem_selo) continue;
          // doc.source vem como "@site/docs/...", o mesmo caminho do git.
          const h = historico[doc.source.replace(/^@site\//, '')];
          if (!h) continue;
          if (h.criado >= limite) selos[doc.permalink] = 'novo';
          else if (h.alterado >= limite) selos[doc.permalink] = 'atualizado';
        }

        // Num grupo do menu com várias páginas novas (um produto que acabou
        // de entrar, por exemplo), só a primeira mostra "Novo": a etiqueta
        // repetida em todas as abas deixa de chamar atenção.
        const permalinks = Object.fromEntries(versao.docs.map((d) => [d.id, d.permalink]));
        const umNovoPorGrupo = (itens) => {
          let jaTemNovo = false;
          for (const item of itens) {
            if (item.type === 'category') umNovoPorGrupo(item.items);
            if (item.type !== 'doc') continue;
            const permalink = permalinks[item.id];
            if (selos[permalink] !== 'novo') continue;
            if (jaTemNovo) delete selos[permalink];
            jaTemNovo = true;
          }
        };
        for (const sidebar of Object.values(versao.sidebars ?? {})) {
          umNovoPorGrupo(sidebar);
        }
      }

      actions.setGlobalData({selos});
    },
  };
};
