import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import starlightThemeNext from 'starlight-theme-next';

export default defineConfig({
  site: 'https://ngx-iconify-stack-docs.wanderlee.site',
  server: {
    allowedHosts: ['ngx-iconify-stack-docs-dev.wanderlee.site', 'localhost'],
  },
  integrations: [
      starlight({
          title: 'Ngx-iconify-stack',
          components: {
            Banner: './src/components/GlobalBanner.astro',
            SocialIcons: './src/components/SocialIcons.astro',
          },
          customCss: ['./src/styles/global.css'],
          head: [
            { tag: 'meta', attrs: { property: 'og:image', content: 'https://ngx-iconify-stack-docs.wanderlee.site/banner.png' } },
            { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/png' } },
            { tag: 'meta', attrs: { property: 'og:image:width', content: '1344' } },
            { tag: 'meta', attrs: { property: 'og:image:height', content: '756' } },
            { tag: 'meta', attrs: { property: 'og:image:alt', content: 'ngx-iconify-stack — Hybrid Iconify engine for Angular' } },
            { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://ngx-iconify-stack-docs.wanderlee.site/banner.png' } },
            { tag: 'meta', attrs: { name: 'twitter:image:alt', content: 'ngx-iconify-stack — Hybrid Iconify engine for Angular' } },
          ],
          defaultLocale: 'root',
          locales: {
              root: { label: 'English', lang: 'en' },
              es: {
                  label: 'Español',
                  lang: 'es',
              },
          },
          logo: {
            src: './src/assets/logo.webp',
          },
          social: [
            { icon: 'github', label: 'GitHub', href: 'https://github.com/WanderleeDev/ngx-iconify-stack' }
          ],
          sidebar: [
              {
                  label: 'Introduction',
                  translations: { es: 'Introducción' },
                  items: [
                      { label: 'Quick Start', translations: { es: 'Inicio Rápido' }, slug: 'guides/quick-start' },
                      { label: 'Configuration', translations: { es: 'Configuración' }, slug: 'guides/configuration' },
                  ],
              },
              {
                  label: 'Guides',
                  translations: { es: 'Guías' },
                  items: [
                      { label: 'Delivery Modes', translations: { es: 'Modos de Entrega' }, slug: 'guides/delivery-modes' },
                      { label: 'Dynamic Icons', translations: { es: 'Iconos Dinámicos' }, slug: 'guides/dynamic-icons' },
                      { label: 'Scanner Limitations', translations: { es: 'Limitaciones del Scanner' }, slug: 'guides/scanner-limitations' },
                      { label: 'AI Agent Integration', translations: { es: 'Integración con Agentes de IA' }, slug: 'guides/agent-integration' },
                  ],
              },
              {
                  label: 'Reference',
                  translations: { es: 'Referencia' },
                  items: [
                      { label: 'Component API', translations: { es: 'API del Componente' }, slug: 'reference/api' },
                      { label: 'Schematics', slug: 'reference/schematics' },
                      { label: 'Common Errors', translations: { es: 'Errores Comunes' }, slug: 'reference/errors' },
                  ],
              },
          ],
          plugins: [starlightThemeNext()],
      }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
