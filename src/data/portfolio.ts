export type ProjectCategory = 'site' | 'automacao';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  impact: string;
  stack: string[];
  /** Link principal do projeto (Vercel ou repositório no GitHub) */
  liveUrl: string;
  /** Link opcional do repositório no GitHub (útil para recrutadores) */
  githubUrl?: string;
  /**
   * Caminho do print local dentro da pasta `public/` (ex: "/previews/orcaflow.jpg").
   * DICA: Se deixar vazio (""), o portfólio gera um print automático direto do `liveUrl`.
   */
  previewImage?: string;
  featured?: boolean;
}

export interface StackItem {
  name: string;
  category: 'Front-end' | 'Back-end' | 'Automações & Dados';
  summary: string;
  accent: string;
  shortCode: string;
}

/**
 * ============================================================================
 * ARQUIVO PRINCIPAL DE CONFIGURAÇÃO DO PORTFÓLIO
 * Edite aqui seus dados pessoais, links de contato, stack e projetos.
 * ============================================================================
 */
export const PORTFOLIO = {
  profile: {
    name: 'Yohan Parrela',
    brandShort: 'yohan.dev',
    avatarUrl: '/avatar.jpg',
    role: 'Desenvolvedor Full-Stack & Automações',
    availabilityBadge: 'Disponível para vagas e projetos',
    headlineTop: 'Sites rápidos e automações',
    headlineHighlight: 'que trabalham por você.',
    subheadline:
      'Desenvolvo aplicações web sob medida e automações inteligentes com React, TypeScript, Node.js, PHP e Python — do código limpo em produção ao resultado real para empresas.',
    location: 'Bauru - SP · Remoto',
    email: 'yohanparrela.dev@gmail.com',
    whatsappUrl:
      'https://wa.me/5514910056585?text=Ol%C3%A1%20Yohan!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.',
    githubUrl: 'https://github.com/YohanParrela',
    linkedinUrl: 'https://www.linkedin.com/in/yohan-parrela-928b28398/',
    resumeUrl: '', // Opcional: coloque "/curriculo.pdf" quando adicionar seu PDF na pasta public/
  },

  highlights: [
    {
      label: 'Sites & Sistemas Web',
      value: 'React · TS · PHP',
      detail: 'Interfaces rápidas, responsivas e prontas para produção',
    },
    {
      label: 'Automações & Integrações',
      value: 'Python · Node.js',
      detail: 'Elimine tarefas manuais conectando APIs, IA e fluxos reais',
    },
    {
      label: 'Entrega Completa',
      value: 'Do código ao deploy',
      detail: 'Código organizado para times e resultado claro para empresas',
    },
  ],

  /**
   * PROJETOS (SITES E AUTOMAÇÕES)
   */
  projects: [
    {
      id: 'orcaflow',
      title: 'OrçaFlow — Orçamentos com IA',
      category: 'automacao',
      shortDescription:
        'Plataforma SaaS que transforma descrições livres em orçamentos profissionais com IA, geração automática de PDF A4, link público de aprovação, Kanban e cobrança integrada.',
      impact: 'SaaS + Automação com IA',
      stack: ['React', 'TypeScript', 'Next.js', 'Supabase'],
      liveUrl: 'https://orcaflow-iota.vercel.app',
      githubUrl: 'https://github.com/YohanParrela/orcaflow',
      previewImage: '/previews/orcaflow.jpg',
      featured: true,
    },
    {
      id: 'leadflow',
      title: 'LeadFlow — Prospecção no Google Maps',
      category: 'automacao',
      shortDescription:
        'Automação em Python que encontra empresas no Google Maps sem site ou com site desatualizado, prioriza negócios bem avaliados e acelera o contato no WhatsApp com ajuda de IA.',
      impact: 'Prospecção & CRM em Python',
      stack: ['Python', 'JavaScript', 'Google Places API', 'SQLite'],
      liveUrl: 'https://github.com/YohanParrela/LeadFlow',
      githubUrl: 'https://github.com/YohanParrela/LeadFlow',
      previewImage: '/previews/leadflow.svg',
      featured: true,
    },
    {
      id: 'rei-do-box',
      title: 'Rei do Box Bauru',
      category: 'site',
      shortDescription:
        'Site institucional sob medida para vidraçaria e esquadrias em Bauru-SP, destacando portfólio de obras reais, diferenciais técnicos e conversão direta para orçamento no WhatsApp.',
      impact: 'Foco em conversão local',
      stack: ['React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: 'https://rei-do-box-bauru-two.vercel.app',
      previewImage: '/previews/rei-do-box.jpg',
    },
    {
      id: 'moveis-pereira',
      title: 'Móveis Pereira — Planejados',
      category: 'site',
      shortDescription:
        'Experiência web sofisticada para marcenaria de móveis planejados em Bauru-SP, apresentando ambientes, processo de criação e fluxo simples para solicitação de orçamento.',
      impact: 'Design editorial & rápido',
      stack: ['React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: 'https://moveis-pereira.vercel.app',
      previewImage: '/previews/moveis-pereira.jpg',
    },
    {
      id: 'savi-clinic',
      title: 'Savi Clinic Odontologia',
      category: 'site',
      shortDescription:
        'Site institucional para clínica odontológica em Bauru-SP com apresentação clara de tratamentos, estrutura da clínica, responsável técnico e agendamento direto pelo WhatsApp.',
      impact: 'Agendamento direto',
      stack: ['React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: 'https://savi-clinic-five.vercel.app',
      previewImage: '/previews/savi-clinic.jpg',
    },
  ] satisfies ProjectItem[],

  stack: [
    {
      name: 'React',
      category: 'Front-end',
      summary: 'Interfaces modernas, componentizadas, fluidas e responsivas.',
      accent: '#38bdf8',
      shortCode: 'Re',
    },
    {
      name: 'TypeScript',
      category: 'Front-end',
      summary: 'Código tipado, seguro e fácil de escalar em times e produtos.',
      accent: '#60a5fa',
      shortCode: 'TS',
    },
    {
      name: 'JavaScript',
      category: 'Front-end',
      summary: 'Interatividade, scripts web e integração dinâmica com APIs.',
      accent: '#facc15',
      shortCode: 'JS',
    },
    {
      name: 'Node.js',
      category: 'Back-end',
      summary: 'APIs REST, webhooks, filas e serviços back-end em alta performance.',
      accent: '#4ade80',
      shortCode: 'Nd',
    },
    {
      name: 'PHP',
      category: 'Back-end',
      summary: 'Sistemas web robustos, painéis administrativos e integrações.',
      accent: '#a78bfa',
      shortCode: 'PHP',
    },
    {
      name: 'Python',
      category: 'Automações & Dados',
      summary: 'Robôs, scraping, rotinas agendadas e automação de processos.',
      accent: '#fbbf24',
      shortCode: 'Py',
    },
  ] satisfies StackItem[],
} as const;
