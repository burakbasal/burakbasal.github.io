export interface Localized {
  en: string
  tr: string
}

export interface ProjectLink {
  label: 'live' | 'source'
  href: string
}

export interface Project {
  index: string
  title: string
  kind: Localized
  description: Localized
  tags: string[]
  image: string
  links: ProjectLink[]
  note?: Localized
  privateRepo?: boolean
}

/**
 * Three projects. Every entry links to a verified public URL and uses a real
 * screenshot. No private or internal links are published.
 */
export const projects: Project[] = [
  {
    index: '01',
    title: 'Roamcroft',
    kind: { en: 'Browser game', tr: 'Tarayıcı oyunu' },
    description: {
      en: 'A browser game about farming and exploration. Live at roamcroft.com.',
      tr: 'Çiftlik ve keşif temalı bir tarayıcı oyunu. Yayında: roamcroft.com.',
    },
    tags: ['TypeScript', 'React', 'Three.js', 'Cloudflare'],
    image: '/images/roamcroft.webp',
    links: [
      { label: 'live', href: 'https://roamcroft.com/' },
      { label: 'source', href: 'https://github.com/burakbasal/Roamcroft' },
    ],
  },
  {
    index: '02',
    title: 'SatKolay',
    kind: { en: 'Marketplace', tr: 'Pazar yeri' },
    description: {
      en: 'A second-hand marketplace. Live at satkolay.com.',
      tr: 'İkinci el pazar yeri. Yayında: satkolay.com.',
    },
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
    image: '/images/satkolay.webp',
    links: [
      { label: 'live', href: 'https://satkolay.com/' },
      { label: 'source', href: 'https://github.com/burakbasal/satkolay' },
    ],
    note: {
      en: 'The public site is currently in maintenance mode.',
      tr: 'Canlı site şu anda bakım modunda.',
    },
  },
  {
    index: '03',
    title: 'VOID',
    kind: { en: 'Messaging', tr: 'Mesajlaşma' },
    description: {
      en: 'A terminal messaging app. Live at void-deh.pages.dev.',
      tr: 'Terminal tabanlı bir mesajlaşma uygulaması. Yayında: void-deh.pages.dev.',
    },
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
    image: '/images/void.webp',
    links: [
      { label: 'live', href: 'https://void-deh.pages.dev/' },
      { label: 'source', href: 'https://github.com/burakbasal/void' },
    ],
  },
]
