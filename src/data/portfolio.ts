export type ProjectCategory = 'site' | 'automacao';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  impact: string;
  stack: string[];
  /** Link do projeto hospedado na Vercel */
  liveUrl: string;
  /** Link opcional do repositório (ótimo para recrutadores) */
  githubUrl?: string;
  /**
   * Caminho do print local dentro da pasta `public/` (ex: "/previews/meu-site.png").
   * DICA: Se deixar vazio (""), o portfólio tenta gerar um print automático direto do `liveUrl`.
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
 * Edite aqui seus dados pessoais, links de contato, stack e projetos da Vercel.
 * ============================================================================
 */
export const PORTFOLIO = {
  profile: {
    name: 'Yohan Parrela',
    brandShort: 'yohan.dev',
    role: 'Desenvolvedor Full-Stack & Automações',
    availabilityBadge: 'Disponível para vagas e projetos',
    headlineTop: 'Sites rápidos e automações',
    headlineHighlight: 'que trabalham por você.',
    subheadline:
      'Desenvolvo aplicações web sob medida e automações inteligentes com React, TypeScript, Node.js, PHP e Python — do código limpo em produção ao resultado real para empresas.',
    location: 'Brasil · Remoto',
    email: 'contato@seudominio.com',
    whatsappUrl: 'https://wa.me/5500000000000?text=Ol%C3%A1!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.',
    githubUrl: 'https://github.com/YohanParrela',
    linkedinUrl: 'https://linkedin.com/in/seu-usuario',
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
      detail: 'Elimine tarefas manuais conectando APIs, CRMs e alertas',
    },
    {
      label: 'Entrega Completa',
      value: 'Do código ao deploy',
      detail: 'Código organizado para times e resultado claro para empresas',
    },
  ],

  /**
   * PROJETOS (SITES E AUTOMAÇÕES)
   * Troque os links `liveUrl` pelos seus endereços reais na Vercel.
   * Para usar um print próprio, salve a imagem em `public/previews/` e aponte em `previewImage`.
   * Se quiser preview automático direto da URL da Vercel, basta deixar `previewImage: ''`.
   */
  projects: [
    {
      id: 'finpulse',
      title: 'FinPulse — Dashboard Financeiro',
      category: 'site',
      shortDescription:
        'Aplicação web de controle financeiro com gráficos interativos, filtros por período e visão clara de receitas e despesas.',
      impact: 'Interface em tempo real',
      stack: ['React', 'TypeScript', 'Node.js'],
      liveUrl: 'https://finpulse-demo.vercel.app',
      githubUrl: 'https://github.com/seu-usuario/finpulse',
      previewImage: '/previews/finpulse.svg',
      featured: true,
    },
    {
      id: 'leadflow',
      title: 'LeadFlow — Automação de Leads & CRM',
      category: 'automacao',
      shortDescription:
        'Fluxo automatizado que captura leads de landing pages, qualifica os dados e dispara mensagens + registro automático no CRM.',
      impact: '-15h/semana de trabalho manual',
      stack: ['Node.js', 'TypeScript', 'Python'],
      liveUrl: 'https://leadflow-automation.vercel.app',
      githubUrl: 'https://github.com/seu-usuario/leadflow',
      previewImage: '/previews/leadflow.svg',
      featured: true,
    },
    {
      id: 'novaclin',
      title: 'NovaClin — Site & Agendamento Online',
      category: 'site',
      shortDescription:
        'Site institucional focado em conversão integrado a painel de horários e confirmação automática de consultas.',
      impact: 'Agendamento 100% online',
      stack: ['PHP', 'JavaScript', 'React'],
      liveUrl: 'https://novaclin-app.vercel.app',
      githubUrl: 'https://github.com/seu-usuario/novaclin',
      previewImage: '/previews/novaclin.svg',
    },
    {
      id: 'monitor-precos',
      title: 'PriceRadar — Monitor de Preços & Alertas',
      category: 'automacao',
      shortDescription:
        'Robô em Python com painel web na Vercel que acompanha variações de mercado diariamente e gera relatórios automáticos.',
      impact: 'Monitoramento 24/7',
      stack: ['Python', 'React', 'TypeScript'],
      liveUrl: 'https://priceradar-bot.vercel.app',
      githubUrl: 'https://github.com/seu-usuario/priceradar',
      previewImage: '/previews/monitor-precos.svg',
    },
    {
      id: 'catalogopro',
      title: 'CatalogoPro — Vitrine Digital Rápida',
      category: 'site',
      shortDescription:
        'Catálogo interativo com busca instantânea, filtros por categoria e fechamento direto no WhatsApp com pedido estruturado.',
      impact: 'Carregamento ultrarrápido',
      stack: ['React', 'TypeScript', 'JavaScript'],
      liveUrl: 'https://catalogopro-web.vercel.app',
      githubUrl: 'https://github.com/seu-usuario/catalogopro',
      previewImage: '/previews/catalogopro.svg',
    },
    {
      id: 'fiscalsync',
      title: 'FiscalSync — Integração Webhooks & ERP',
      category: 'automacao',
      shortDescription:
        'Orquestrador de webhooks que conecta pagamentos, emissão de notas e notificações por e-mail com logs de auditoria.',
      impact: 'Zero retrabalho operacional',
      stack: ['PHP', 'Node.js', 'JavaScript'],
      liveUrl: 'https://fiscalsync-panel.vercel.app',
      githubUrl: 'https://github.com/seu-usuario/fiscalsync',
      previewImage: '/previews/fiscalsync.svg',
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
