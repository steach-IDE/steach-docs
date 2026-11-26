import starlight from '@astrojs/starlight'
import { defineConfig, passthroughImageService } from 'astro/config'
import mermaid from 'astro-mermaid'

const sidebar = [
  {
    label: 'Scrib Studio',
    collapsed: false,
    items: [{ autogenerate: { directory: 'scrib/studio' } }],
  },
  {
    label: 'Aegil',
    collapsed: false,
    items: [
      { label: 'Coming Soon', link: '/aegil/', badge: { text: 'Soon', variant: 'note' } },
    ],
  },
  {
    label: 'Links',
    items: [
      { label: 'steachIDE', link: 'https://steachide.com', attrs: { target: '_blank', rel: 'noopener noreferrer' } },
      { label: 'GitHub', link: 'https://github.com/steach-IDE/scrib', attrs: { target: '_blank', rel: 'noopener noreferrer' } },
    ],
  },
]

export default defineConfig({
  site: 'https://docs.steachide.com',
  image: { service: passthroughImageService() },
  integrations: [
    mermaid({ theme: 'dark', autoTheme: true }),
    starlight({
      title: 'Steach Docs',
      description: 'Official documentation for Scrib Studio — design multi-screen apps visually in the browser, preview prototypes, and export Flutter projects.',
      logo: { src: './src/assets/scrib.svg', alt: 'Steach Docs' },
      favicon: '/favicon.svg',
      customCss: ['@fontsource-variable/manrope', '@fontsource-variable/jetbrains-mono', './src/styles/steach.css'],
      lastUpdated: true,
      pagination: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 4 },
      components: {
        Banner: './src/components/Banner.astro',
        Header: './src/components/Header.astro',
        Sidebar: './src/components/Sidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
      },
      sidebar,
    }),
  ],
})
