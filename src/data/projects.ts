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
 * The portfolio shows three projects only. Every entry links to a verified
 * public URL and uses a screenshot captured from the live page or supplied by
 * the owner. No private or internal links are published.
 */
export const projects: Project[] = [
  {
    index: '01',
    title: 'Roamcroft',
    kind: { en: 'Browser game · Public', tr: 'Tarayıcı oyunu · Açık kaynak' },
    description: {
      en: 'An isometric, real-time 3D farming and exploration world with cooperative village building. Live at roamcroft.com.',
      tr: 'İzometrik, gerçek zamanlı 3D çiftlik ve keşif dünyası; co-op köy kurma. Yayında: roamcroft.com.',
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
    title: 'satkolay',
    kind: { en: 'Marketplace · Public', tr: 'Pazar yeri · Açık kaynak' },
    description: {
      en: 'A second-hand marketplace built with Next.js and a PostgreSQL data layer. Live at satkolay.com.',
      tr: 'Next.js ve PostgreSQL veri katmanıyla geliştirilmiş ikinci el pazar yeri. Yayında: satkolay.com.',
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
    title: 'void',
    kind: { en: 'Messaging · Live demo', tr: 'Mesajlaşma · Canlı demo' },
    description: {
      en: 'A keyboard-first, real-time terminal messaging platform with rooms, direct messages and Supabase Realtime. Live at void-deh.pages.dev.',
      tr: 'Klavyeye odaklı, gerçek zamanlı terminal mesajlaşma platformu; odalar, özel mesajlar ve Supabase Realtime. Yayında: void-deh.pages.dev.',
    },
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    image: '/images/void.webp',
    links: [
      { label: 'live', href: 'https://void-deh.pages.dev/' },
      { label: 'source', href: 'https://github.com/burakbasal/void' },
    ],
  },
]
