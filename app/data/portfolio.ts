export type Locale = 'en' | 'pt'

export interface NavItem {
  label: string
  href: string
}

export interface Stat {
  value: string
  label: string
}

export interface ExperienceItem {
  period: string
  company: string
  role: string
  description: string
  stack: string[]
  current?: boolean
}

export interface Project {
  index: string
  title: string
  kind: string
  description: string
  stack: string[]
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  liveUrl?: string
  codeUrl?: string
}

export interface StackGroup {
  label: string
  items: string[]
}

export interface SocialLink {
  label: string
  value: string
  href: string
}

export interface SectionCopy {
  index: string
  label: string
  title: string
  emphasis: string
  description?: string
}

export interface PortfolioContent {
  meta: {
    title: string
    description: string
  }
  labels: {
    menu: string
    close: string
    skip: string
    email: string
    current: string
    live: string
    source: string
    language: string
  }
  nav: NavItem[]
  hero: {
    availability: string
    firstName: string
    lastName: string
    role: string
    location: string
    statement: string
    scroll: string
    range: string
  }
  statement: {
    title: string
    emphasis: string
    body: string
  }
  profile: SectionCopy & {
    body: string[]
    stats: Stat[]
    note: string
  }
  experience: SectionCopy & {
    items: ExperienceItem[]
  }
  work: SectionCopy & {
    projects: Project[]
    moreLabel: string
    moreUrl: string
  }
  stack: SectionCopy & {
    groups: StackGroup[]
  }
  contact: SectionCopy & {
    description: string
    email: string
    links: SocialLink[]
    note: string
  }
  footer: {
    rights: string
    builtWith: string
    backToTop: string
  }
}

export const portfolio: Record<Locale, PortfolioContent> = {
  en: {
    meta: {
      title: 'William Meier — Full Stack Developer',
      description:
        'Full stack developer with 5+ years of experience building robust, scalable web applications — from back-end to front-end, specializing in PHP and Laravel.',
    },
    labels: {
      menu: 'Menu',
      close: 'Close',
      skip: 'Skip to content',
      email: 'Email',
      current: 'Current',
      live: 'Live site',
      source: 'Source code',
      language: 'Language',
    },
    nav: [
      { label: 'Profile', href: '#profile' },
      { label: 'Experience', href: '#experience' },
      { label: 'Work', href: '#work' },
      { label: 'Stack', href: '#stack' },
      { label: 'Contact', href: '#contact' },
    ],
    hero: {
      availability: 'Available for select projects',
      firstName: 'William',
      lastName: 'Meier',
      role: 'Full Stack Developer',
      location: 'Brazil · UTC−3',
      statement:
        'I design and build robust web systems — from data model to interface — with a focus on clarity, performance and the details that make software feel effortless.',
      scroll: 'Scroll to explore',
      range: '01 — 05',
    },
    statement: {
      title: 'Good software is mostly',
      emphasis: 'quiet.',
      body: 'The model, the API and the interface doing their jobs without asking for attention.',
    },
    profile: {
      index: '01',
      label: 'Profile',
      title: 'I build systems that',
      emphasis: 'hold up.',
      body: [
        "I'm a full stack developer with 5+ years of experience building robust, scalable web applications. My core is the PHP/Laravel ecosystem, but I work across the stack — architecture, APIs, database design and the interface.",
        "I care about the details that make software feel simple: clear models, predictable APIs, fast pages and interfaces that don't get in the way.",
      ],
      stats: [
        { value: '5+', label: 'Years building for the web' },
        { value: '2', label: 'Companies' },
        { value: '2', label: 'Featured projects' },
      ],
      note: 'Currently building at Alcance Tecnologia.',
    },
    experience: {
      index: '02',
      label: 'Experience',
      title: 'Where I have been',
      emphasis: 'building.',
      description: 'A short history of the teams and systems I have worked with.',
      items: [
        {
          period: '2023 — Present',
          company: 'Alcance Tecnologia',
          role: 'Full Stack Developer',
          description:
            'Architecting and engineering high-performance web systems with Laravel and Vue. I work on scalable architecture, complex business logic and the UI details that make daily workflows feel effortless.',
          stack: ['PHP', 'Laravel', 'Livewire', 'Vue.js', 'Tailwind CSS', 'MySQL', 'Git'],
          current: true,
        },
        {
          period: '2020 — 2023',
          company: 'Usios Sistemas',
          role: 'Full Stack Developer',
          description:
            'Full-cycle development of responsive web applications and modernization of legacy systems. Responsible for database design, back-end logic and front-end pages.',
          stack: ['PHP', 'JavaScript', 'MySQL', 'Sass', 'Bootstrap', 'Git'],
        },
      ],
    },
    work: {
      index: '03',
      label: 'Selected work',
      title: 'A few things I have',
      emphasis: 'shipped.',
      description: 'Selected projects that show how I think and build.',
      projects: [
        {
          index: '01',
          title: 'AmeriPrev',
          kind: 'Enterprise platform',
          description:
            'An enterprise-grade pension management system for the City of Americana. Complex business rules, multiple roles and an interface built for daily use.',
          stack: ['PHP', 'Laravel', 'Livewire', 'Tailwind CSS', 'Alpine.js', 'MySQL'],
          image: '/images/projects/ameriprev.webp',
          imageAlt: 'AmeriPrev pension management portal homepage',
          imageWidth: 1280,
          imageHeight: 720,
          liveUrl: 'https://ameriprev.com.br/',
        },
        {
          index: '02',
          title: 'Music App',
          kind: 'Product experiment',
          description:
            'A high-fidelity audio streaming platform with real-time processing, Firebase and a dynamic Vue interface.',
          stack: ['Vue.js', 'Firebase', 'Tailwind CSS'],
          image: '/images/projects/musicapp.webp',
          imageAlt: 'Music App streaming interface with album artwork and track list',
          imageWidth: 1280,
          imageHeight: 960,
          liveUrl: 'https://music-r5z3qt527-williammeier.vercel.app',
          codeUrl: 'https://github.com/williammeier/vue-music-app',
        },
      ],
      moreLabel: 'More on GitHub',
      moreUrl: 'https://github.com/williammeier',
    },
    stack: {
      index: '04',
      label: 'Stack',
      title: 'The tools behind',
      emphasis: 'the work.',
      description: 'The tools I use to move from idea to production.',
      groups: [
        {
          label: 'Back-end',
          items: ['PHP', 'Laravel', 'Livewire', 'MySQL'],
        },
        {
          label: 'Front-end',
          items: ['Vue.js', 'Nuxt', 'TypeScript', 'Tailwind CSS', 'Alpine.js'],
        },
        {
          label: 'Tooling',
          items: ['Git', 'Vite', 'Vitest', 'ESLint'],
        },
        {
          label: 'Practices',
          items: ['API design', 'Database modeling', 'Performance', 'Accessibility'],
        },
      ],
    },
    contact: {
      index: '05',
      label: 'Contact',
      title: 'Have a project in mind?',
      emphasis: "Let's talk.",
      description:
        "I'm open to full-time roles and select freelance projects. The fastest way to reach me is email.",
      email: 'william.meier@outlook.com',
      links: [
        {
          label: 'LinkedIn',
          value: 'linkedin.com/in/williammeier01',
          href: 'https://www.linkedin.com/in/williammeier01',
        },
        {
          label: 'GitHub',
          value: 'github.com/williammeier',
          href: 'https://github.com/williammeier',
        },
        {
          label: 'WhatsApp',
          value: '+55 49 99923 5930',
          href: 'https://api.whatsapp.com/send?phone=5549999235930',
        },
      ],
      note: 'Based in Brazil · Open to remote work',
    },
    footer: {
      rights: '© 2026 William Meier. All rights reserved.',
      builtWith: 'Built with Nuxt 4.7, Tailwind CSS 4 and Reka UI.',
      backToTop: 'Back to top',
    },
  },

  pt: {
    meta: {
      title: 'William Meier — Desenvolvedor Full Stack',
      description:
        'Desenvolvedor full stack com mais de 5 anos de experiência criando aplicações web robustas e escaláveis — do back-end ao front-end, com foco em PHP e Laravel.',
    },
    labels: {
      menu: 'Menu',
      close: 'Fechar',
      skip: 'Pular para o conteúdo',
      email: 'E-mail',
      current: 'Atual',
      live: 'Ver site',
      source: 'Código',
      language: 'Idioma',
    },
    nav: [
      { label: 'Perfil', href: '#profile' },
      { label: 'Experiência', href: '#experience' },
      { label: 'Projetos', href: '#work' },
      { label: 'Stack', href: '#stack' },
      { label: 'Contato', href: '#contact' },
    ],
    hero: {
      availability: 'Disponível para projetos selecionados',
      firstName: 'William',
      lastName: 'Meier',
      role: 'Desenvolvedor Full Stack',
      location: 'Brasil · UTC−3',
      statement:
        'Projeto e construo sistemas web robustos — do modelo de dados à interface — com foco em clareza, performance e nos detalhes que fazem o software parecer simples.',
      scroll: 'Role para explorar',
      range: '01 — 05',
    },
    statement: {
      title: 'Bom software é, em grande parte,',
      emphasis: 'silencioso.',
      body: 'O modelo, a API e a interface fazendo seu trabalho sem pedir atenção.',
    },
    profile: {
      index: '01',
      label: 'Perfil',
      title: 'Construo sistemas que',
      emphasis: 'duram.',
      body: [
        'Sou desenvolvedor full stack com mais de 5 anos de experiência criando aplicações web robustas e escaláveis. Meu núcleo é o ecossistema PHP/Laravel, mas atuo em toda a stack — arquitetura, APIs, modelagem de dados e interface.',
        'Gosto dos detalhes que fazem o software parecer simples: modelos claros, APIs previsíveis, páginas rápidas e interfaces que não atrapalham.',
      ],
      stats: [
        { value: '5+', label: 'Anos construindo para a web' },
        { value: '2', label: 'Empresas' },
        { value: '2', label: 'Projetos em destaque' },
      ],
      note: 'Atualmente construindo na Alcance Tecnologia.',
    },
    experience: {
      index: '02',
      label: 'Experiência',
      title: 'Onde venho',
      emphasis: 'construindo.',
      description: 'Uma breve história dos times e sistemas com que trabalhei.',
      items: [
        {
          period: '2023 — Presente',
          company: 'Alcance Tecnologia',
          role: 'Desenvolvedor Full Stack',
          description:
            'Arquitetando e desenvolvendo sistemas web de alta performance com Laravel e Vue. Atuo em arquitetura escalável, regras de negócio complexas e nos detalhes de UI que tornam o trabalho diário mais fluido.',
          stack: ['PHP', 'Laravel', 'Livewire', 'Vue.js', 'Tailwind CSS', 'MySQL', 'Git'],
          current: true,
        },
        {
          period: '2020 — 2023',
          company: 'Usios Sistemas',
          role: 'Desenvolvedor Full Stack',
          description:
            'Desenvolvimento full-cycle de aplicações web responsivas e modernização de sistemas legados. Responsável pelo design de banco de dados, lógica de back-end e páginas front-end.',
          stack: ['PHP', 'JavaScript', 'MySQL', 'Sass', 'Bootstrap', 'Git'],
        },
      ],
    },
    work: {
      index: '03',
      label: 'Projetos',
      title: 'Algumas coisas que',
      emphasis: 'entreguei.',
      description: 'Projetos selecionados que mostram como penso e construo.',
      projects: [
        {
          index: '01',
          title: 'AmeriPrev',
          kind: 'Plataforma corporativa',
          description:
            'Sistema de gestão previdenciária de nível corporativo para a cidade de Americana. Regras de negócio complexas, múltiplos perfis e uma interface feita para o uso diário.',
          stack: ['PHP', 'Laravel', 'Livewire', 'Tailwind CSS', 'Alpine.js', 'MySQL'],
          image: '/images/projects/ameriprev.webp',
          imageAlt: 'Página inicial do portal de gestão previdenciária AmeriPrev',
          imageWidth: 1280,
          imageHeight: 720,
          liveUrl: 'https://ameriprev.com.br/',
        },
        {
          index: '02',
          title: 'Music App',
          kind: 'Experimento de produto',
          description:
            'Plataforma de streaming de áudio de alta fidelidade com processamento em tempo real, Firebase e uma interface dinâmica em Vue.',
          stack: ['Vue.js', 'Firebase', 'Tailwind CSS'],
          image: '/images/projects/musicapp.webp',
          imageAlt: 'Interface do Music App com capa de álbum e lista de faixas',
          imageWidth: 1280,
          imageHeight: 960,
          liveUrl: 'https://music-r5z3qt527-williammeier.vercel.app',
          codeUrl: 'https://github.com/williammeier/vue-music-app',
        },
      ],
      moreLabel: 'Mais no GitHub',
      moreUrl: 'https://github.com/williammeier',
    },
    stack: {
      index: '04',
      label: 'Stack',
      title: 'As ferramentas por trás',
      emphasis: 'do trabalho.',
      description: 'As ferramentas que uso para levar uma ideia à produção.',
      groups: [
        {
          label: 'Back-end',
          items: ['PHP', 'Laravel', 'Livewire', 'MySQL'],
        },
        {
          label: 'Front-end',
          items: ['Vue.js', 'Nuxt', 'TypeScript', 'Tailwind CSS', 'Alpine.js'],
        },
        {
          label: 'Ferramentas',
          items: ['Git', 'Vite', 'Vitest', 'ESLint'],
        },
        {
          label: 'Práticas',
          items: ['Design de APIs', 'Modelagem de dados', 'Performance', 'Acessibilidade'],
        },
      ],
    },
    contact: {
      index: '05',
      label: 'Contato',
      title: 'Tem um projeto em mente?',
      emphasis: 'Vamos conversar.',
      description:
        'Estou aberto a posições full-time e projetos freelance selecionados. O caminho mais rápido é o e-mail.',
      email: 'william.meier@outlook.com',
      links: [
        {
          label: 'LinkedIn',
          value: 'linkedin.com/in/williammeier01',
          href: 'https://www.linkedin.com/in/williammeier01',
        },
        {
          label: 'GitHub',
          value: 'github.com/williammeier',
          href: 'https://github.com/williammeier',
        },
        {
          label: 'WhatsApp',
          value: '+55 49 99923 5930',
          href: 'https://api.whatsapp.com/send?phone=5549999235930',
        },
      ],
      note: 'Baseado no Brasil · Aberto a trabalho remoto',
    },
    footer: {
      rights: '© 2026 William Meier. Todos os direitos reservados.',
      builtWith: 'Feito com Nuxt 4.7, Tailwind CSS 4 e Reka UI.',
      backToTop: 'Voltar ao topo',
    },
  },
}
