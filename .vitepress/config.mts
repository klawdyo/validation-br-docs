import { defineConfig } from 'vitepress';
import Shared from '../.vitepress/shared';
import path from 'path';

import { sideBar as v1SideBar } from '../src/v1/.vitepress/v1.config.ts';
import { sideBar as v2SideBar } from '../src/v2/.vitepress/v2.config.ts';
import Unocss from 'unocss/vite'
import { Versions } from './theme/versions.enum.ts';

const NOINDEX_PAGES = ['404.md'];
const NOINDEX_URLS = NOINDEX_PAGES.map((p) => p.replace(/\.md$/, ''));

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "src",

  title: Shared.name,
  description: Shared.description,
  // Idioma do conteúdo: define o <html lang> (o padrão do VitePress é en-US)
  lang: 'pt-BR',
  // Sufixo da marca no <title>; a home usa só o nome do site
  titleTemplate: `:title | ${Shared.name}`,
  cleanUrls: true,
  // Índices de subpasta (index.md) são servidos sem barra final na Vercel (cleanUrls: true)
  ignoreDeadLinks: [/^\/(v1|blog|v2\/integrations|v2\/standard-schema)$/],

  sitemap: {
    hostname: Shared.url,
    // Páginas de teste/demo e a 404 não devem aparecer no sitemap
    transformItems: (items) =>
      items
        .filter((item) => !NOINDEX_URLS.includes(item.url.replace(/^\//, '')))
        // Remove barra final de qualquer índice de subpasta (/v1, /blog, /v2/integrations, /v2/standard-schema), igual à canonical
        .map((item) => ({ ...item, url: item.url.replace(/\/$/, '') })),
  },

  transformHead({ page, pageData, title, description }) {
    // Páginas que não devem ser indexadas: sem canonical e com noindex
    if (NOINDEX_PAGES.includes(page)) {
      return [['meta', { name: 'robots', content: 'noindex, nofollow' }]];
    }

    let clean = page.replace(/\.md$/, '');
    if (clean.endsWith('/index') || clean === 'index') {
      clean = clean.replace(/(^|\/)index$/, '');
    }

    // Se for uma página sem v1, v2 e blog (ex: 'cpf', 'install', etc.), a rota canônica é na v2
    if (!clean.startsWith('v1') && !clean.startsWith('v2') && !clean.startsWith('blog') && clean !== '') {
      clean = `v2/${clean}`;
    }

    const canonicalPath = clean ? `/${clean}` : '/';
    const canonicalUrl = `${Shared.url.replace(/\/$/, '')}${canonicalPath}`;

    const baseTitle = pageData.frontmatter.title || title || Shared.name;
    // Mantém og:title e twitter:title iguais ao <title>, sem duplicar a marca
    const pageTitle = baseTitle.includes(Shared.name) ? baseTitle : `${baseTitle} | ${Shared.name}`;
    const pageDescription = pageData.frontmatter.description || description || Shared.description;
    const isBlogPost = clean.startsWith('blog/') && clean !== 'blog';
    const coverPath = typeof pageData.frontmatter.cover === 'string' ? pageData.frontmatter.cover : '/logo-light.jpg';
    const ogImage = coverPath.startsWith('http')
      ? coverPath
      : `${Shared.url.replace(/\/$/, '')}${coverPath}`;

    return [
      ['link', { rel: 'canonical', href: canonicalUrl }],

      // Open Graph
      ['meta', { property: 'og:type', content: isBlogPost ? 'article' : 'website' }],
      ['meta', { property: 'og:site_name', content: Shared.name }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:image', content: ogImage }],
      ['meta', { property: 'og:locale', content: 'pt_BR' }],

      // Twitter Card
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
      ['meta', { name: 'twitter:image', content: ogImage }],
    ];
  },

  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Public+Sans:wght@400;500;600;700;800&display=swap',
      },
    ],
    ['link', { rel: 'icon', type: 'image/jpeg', href: '/logo-dark.jpg' }],
    ['meta', { name: 'keywords', content: Shared.keywords }],
    ['meta', { name: 'author', content: 'validation-br' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { name: 'theme-color', content: '#1D4ED8' }],
    ['link', { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' }],

    // <meta name="google-adsense-account" content="ca-pub-9643986318610515">
    ['meta', { name: 'google-adsense-account', content: 'ca-pub-9643986318610515' }],
    [
      'script',
      { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-9TQH37109T' }
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-9TQH37109T');`
    ]
  ],

  vite: {
    plugins: [
      Unocss(),
    ],

    resolve: {
      alias: {
        '@': path.resolve(__dirname, '..')
      }
    }
  },

  themeConfig: {

    siteTitle: `${Shared.name}`,

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Blog', link: '/blog' },
      {
        text: 'Versão',
        items: [
          { text: Versions.current, link: '/v2/install', },
          { text: Versions.legacy, link: '/v1', },
        ]
      },
    ],

    logo: '/logo-transparent.png',

    sidebar: {
      '/blog': [],
      '/blog/': [],
      '/v1/': v1SideBar,
      '/v2/': v2SideBar,
      '/': v2SideBar,
    },

    editLink: {
      text: 'Edite esta página no GitHub',
      pattern: 'https://github.com/klawdyo/validation-br-docs/tree/main/src/:path',
    },

    lastUpdated: {
      text: 'Atualização',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short',
        timeZone: 'America/Sao_Paulo'
      }
    },

    returnToTopLabel: 'Topo',

    socialLinks: [
      { icon: 'github', link: Shared.github },
      { icon: 'npm', link: Shared.npm },
    ]
  }
});
