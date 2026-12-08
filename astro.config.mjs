// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Virada de dominio em 2026-09-25. O canonico e SEM www: o proprio servidor
// responde 301 de www.procgroup.com.br para procgroup.com.br.
// SITE_URL existe para subir uma COPIA de avaliacao em outro endereco (uma
// pages.dev, por exemplo) sem mexer no arquivo: como o host deixa de ser o da
// Proc, EH_PRODUCAO fica false e toda pagina sai com noindex, que e o que se
// quer numa copia. Sem a variavel, nada muda.
const SITE = process.env.SITE_URL ?? 'https://procgroup.com.br';

// Espelha src/utils/deploy.ts — config .mjs nao consegue importar .ts, entao a
// checagem esta repetida aqui. Se a lista de hosts mudar la, mude aqui tambem.
const EH_PRODUCAO = ['www.procgroup.com.br', 'procgroup.com.br'].includes(new URL(SITE).host);

// Enderecos mortos, todos apontando para onde a coisa esta hoje.
//
// Duas mudancas se acumulam aqui:
//   1. 2026-08-26 o site foi dividido em /governo e /empresas;
//   2. 2026-08-27 o CEO tirou cidade e governo daqui — eles ganham site
//      proprio — e o lado corporativo subiu de /empresas para a raiz.
//
// Ou seja: /empresas/* virou /*, e /governo/* nao tem equivalente neste site.
// O que era do lado publico vai para a home; mandar para uma 404 castigaria
// quem clicou num link que a propria Proc divulgou.
const CORPORATIVAS = ['', '/empresa', '/contato', '/cases',
  '/solucoes', '/solucoes/ambientes-inteligentes', '/solucoes/ia-industrial',
  '/solucoes/infraestrutura-de-ti'];
const PUBLICAS = ['', '/empresa', '/contato', '/cases', '/plataforma-proc-ai',
  '/solucoes', '/solucoes/cidades-inteligentes'];

// O destino do redirect e uma URL que o navegador vai seguir: precisa do base
// path, senao na GitHub Pages ele sai de /procgroup-site/empresas/cases para
// /cases e cai numa 404 do dominio. (Os enderecos de ORIGEM nao levam base: o
// Astro ja gera o arquivo dentro do base.) Quando o site for para o dominio da
// Proc, BASE vira '' e os destinos ficam certos sozinhos.
// Vazio no dominio proprio. Nao use '/': os destinos de REDIRECTS sao montados
// por concatenacao e sairiam com barra dupla.
const BASE = '';
const REDIRECTS = {};
for (const pref of ['', '/en', '/es']) {
  const raiz = pref || '/';
  for (const rota of CORPORATIVAS) {
    REDIRECTS[`${pref}/empresas${rota}`] = `${BASE}${pref}${rota}` || '/';
  }
  for (const rota of PUBLICAS) {
    REDIRECTS[`${pref}/governo${rota}`] = `${BASE}${raiz}`;
  }
  // A pagina de escolha entre os dois publicos e a solucao de cidades nunca
  // mais existem: a raiz e a home, e cidades foi embora com o setor publico.
  REDIRECTS[`${pref}/comecar`] = `${BASE}${raiz}`;
  REDIRECTS[`${pref}/solucoes/cidades-inteligentes`] = `${BASE}${raiz}`;
  // A pagina da Plataforma Proc AI saiu do site em 2026-09-24. O que ela
  // apresentava — a base comum das solucoes — vive hoje na visao geral de
  // solucoes, entao os dois enderecos antigos levam para la.
  REDIRECTS[`${pref}/plataforma-proc-ai`] = `${BASE}${pref}/solucoes`;
  REDIRECTS[`${pref}/empresas/plataforma-proc-ai`] = `${BASE}${pref}/solucoes`;
  // Cases esta DESLIGADA (src/data/secoes.ts, 2026-09-25), nao apagada. Enquanto
  // estiver assim, quem chega pelo endereco antigo vai para solucoes em vez de
  // bater numa 404. ⚠️ Estas duas linhas saem no dia em que a secao voltar: com
  // a pagina existindo de novo, o redirect passa a atropelar a propria pagina.
  REDIRECTS[`${pref}/cases`] = `${BASE}${pref}/solucoes`;
  REDIRECTS[`${pref}/empresas/cases`] = `${BASE}${pref}/solucoes`;
}


// Virada de 2026-10-20: a reestruturacao do documento "Ajustes no site" (que era
// o /preview/) assumiu o portugues da raiz. As paginas PT antigas deixaram de
// ser geradas (EN e ES continuam), e cada endereco antigo leva para a pagina
// nova que cobre o mesmo assunto. Mesmo mapa da copia de avaliacao
// (scripts/copia-avaliacao.mjs). Ambientes Inteligentes e IA Industrial nao
// existem mais como area: o assunto delas vive em Visao Computacional.
const PT_ANTIGAS = {
  '/empresa': '/a-proc',
  '/solucoes/infraestrutura-de-ti': '/infraestrutura-de-ti',
  '/solucoes/ambientes-inteligentes': '/visao-computacional',
  '/solucoes/ambientes-inteligentes/visao-computacional': '/visao-computacional',
  '/solucoes/ia-industrial': '/visao-computacional',
};
for (const [de, para] of Object.entries(PT_ANTIGAS)) REDIRECTS[de] = `${BASE}${para}`;
// /empresas/empresa e afins apontavam para um endereco que agora tambem
// redireciona: aponta direto para o destino final, sem redirect em cadeia.
for (const [de, para] of Object.entries(REDIRECTS)) {
  const final = PT_ANTIGAS[para.slice(BASE.length)];
  if (final) REDIRECTS[de] = `${BASE}${final}`;
}

// https://astro.build/config
export default defineConfig({
  site: SITE,
  base: BASE || '/',
  redirects: REDIRECTS,
  integrations: [
    // Sitemap so em producao. Enquanto o site e preview no github.io, todas as
    // paginas saem com meta noindex (BaseLayout.astro) — publicar um sitemap
    // junto seria um convite explicito ao rastreamento, contradizendo a meta.
    // Volta sozinho quando `site` virar o dominio da Proc; nada a reverter.
    ...(EH_PRODUCAO ? [sitemap({
      // Páginas noindex ficam fora do sitemap (sinal contraditório): a 404 e
      // a landing /evento (chaveiro NFC, acesso direto). O endsWith preserva
      // /eventos/, que é a agenda pública e deve continuar no sitemap.
      //
      // /preview/ é a reestruturação do documento de 2026-10-05 montada para
      // aprovação. Sai do sitemap por dois motivos: já nasce noindex, e um
      // sitemap não divulga endereço interno que ainda não foi aprovado.
      filter: (page) =>
        !page.includes('/404') &&
        !page.endsWith('/evento/') &&
        !page.includes('/preview/') &&
        // Blog EN/ES é o mesmo texto PT com o menu traduzido (canonical aponta
        // para o PT), e as áreas antigas em EN/ES não existem mais em PT.
        !/\/(en|es)\/blog\//.test(page) &&
        !/\/(en|es)\/solucoes\/(ambientes-inteligentes|ia-industrial|infraestrutura-de-ti)/.test(page),
    })] : []),
  ],
  image: {
    // As capas do blog vêm do WordPress. Autorizar o domínio permite que o
    // astro:assets baixe no build e gere WebP redimensionado local — sem isso
    // as imagens iam para o HTML como <img> remoto, em tamanho original
    // (PNGs de até 2,5 MB num card de 480px).
    remotePatterns: [{ protocol: 'https', hostname: 'procgroup.com.br' }],
  },
  i18n: {
    locales: ['pt', 'en', 'es'],
    defaultLocale: 'pt',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
