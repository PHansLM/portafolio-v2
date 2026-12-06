export type Locale = 'es' | 'en';
export type ProjectCategory = 'all' | 'go-prod' | 'data-ml' | 'backend-platforms';

export interface PreviewAsset {
  label: string;
  src: string;
  caption: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'client' | 'service' | 'data' | 'ops';
  summary: string;
  decisions: string[];
  tech: string[];
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label: string;
}

export interface ApiEndpointSpec {
  method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  path: string;
  auth: 'Public' | 'admin_sys';
  summary: string;
  queryOrBody?: string;
  responseStatus: number;
  responseExample: string;
  curlExample: string;
  engineeringNote: string;
}

export interface ProjectCaseStudy {
  slug: string;
  order: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: string;
  badge: string;
  role: string;
  period: string;
  featured: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
  live?: string;
  github?: string;
  githubBack?: string;
  githubFront?: string;
  previews?: PreviewAsset[];
  blueprintTag?: string;
  blueprintLines?: string[];
  problem: string;
  architectureSummary: string;
  decisions: { title: string; detail: string }[];
  outcomes: string[];
  diagram?: {
    caption: string;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
  apiEndpoints?: ApiEndpointSpec[];
}

export interface ExperienceItem {
  period: string;
  duration: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  stack: string[];
  highlight?: boolean;
}

export interface CertificationItem {
  date: string;
  title: string;
  issuer: string;
  detail: string;
  url?: string;
}

export interface StackCategory {
  title: string;
  subtitle: string;
  items: { name: string; level: string; detail: string; primary?: boolean }[];
}

export interface MethodologyStep {
  step: string;
  title: string;
  description: string;
}

export const PROFILE = {
  fullName: 'Pablo Hans Limachi Martinez',
  shortName: 'Pablo Limachi',
  email: 'limachi.martinez.pablo.hans@gmail.com',
  github: 'https://github.com/PHansLM',
  linkedin: 'https://www.linkedin.com/in/phans-limachi/',
  efsetUrl: 'https://cert.efset.org/24R8dq',
  cvPath: '/CV_Pablo Limachi.pdf',
  cvPathEn: '/CV_Pablo_Limachi_EN.pdf',
};

export const TICKER_ITEMS: Record<Locale, string[]> = {
  es: [
    'GO & GIN REST APIS',
    'POSTGRESQL & MODELADO RELACIONAL',
    'PYTHON & FASTAPI',
    'SPRING BOOT',
    'CLUSTERING PONDERADO (LAPOP)',
    'OPENAPI / SWAGGER AUTOMATION',
    'STREAMLIT & DATA ANALYTICS',
    'ERP EMPRESARIAL (PXP)',
    'CONCURRENCIA & BATCH PROCESSING',
  ],
  en: [
    'GO & GIN REST APIS',
    'POSTGRESQL & RELATIONAL MODELING',
    'PYTHON & FASTAPI',
    'SPRING BOOT',
    'WEIGHTED CLUSTERING (LAPOP)',
    'OPENAPI / SWAGGER AUTOMATION',
    'STREAMLIT & DATA ANALYTICS',
    'ENTERPRISE ERP (PXP)',
    'CONCURRENCY & BATCH PROCESSING',
  ],
};

export const HERO_STACK_LAYERS: Record<
  Locale,
  { id: string; code: string; title: string; subtitle: string; metrics: string }[]
> = {
  es: [
    {
      id: 'top',
      code: 'PL // BACKEND & DATA',
      title: 'Sistemas & Datos en Producción',
      subtitle: 'Go · FastAPI · Spring Boot · PostgreSQL',
      metrics: 'ENDE · Atrevida Fit · ElectoCluster',
    },
    {
      id: 'api',
      code: 'CAPA 01 // SERVICIOS',
      title: 'APIs REST, Concurrencia & OAuth',
      subtitle: 'Contratos OpenAPI sincronizados con Git Hooks',
      metrics: 'Go (Gin) · FastAPI · Spring Boot',
    },
    {
      id: 'data',
      code: 'CAPA 02 // PERSISTENCIA',
      title: 'Modelado Relacional & Batch',
      subtitle: 'Snapshots históricos, soft-delete y optimización SQL',
      metrics: 'PostgreSQL · MySQL · ERP PXP',
    },
    {
      id: 'ml',
      code: 'CAPA 03 // ANALÍTICA & ML',
      title: 'Clustering Ponderado & Validación',
      subtitle: 'WKMedoids, W-Hierarchical y W-DBSCAN reproducibles',
      metrics: 'Python · Scikit-learn · Streamlit',
    },
  ],
  en: [
    {
      id: 'top',
      code: 'PL // BACKEND & DATA',
      title: 'Production Systems & Data',
      subtitle: 'Go · FastAPI · Spring Boot · PostgreSQL',
      metrics: 'ENDE · Atrevida Fit · ElectoCluster',
    },
    {
      id: 'api',
      code: 'LAYER 01 // SERVICES',
      title: 'REST APIs, Concurrency & OAuth',
      subtitle: 'OpenAPI contracts synced via Git Hooks',
      metrics: 'Go (Gin) · FastAPI · Spring Boot',
    },
    {
      id: 'data',
      code: 'LAYER 02 // PERSISTENCE',
      title: 'Relational Modeling & Batch',
      subtitle: 'Historical snapshots, soft-delete & SQL tuning',
      metrics: 'PostgreSQL · MySQL · PXP ERP',
    },
    {
      id: 'ml',
      code: 'LAYER 03 // ANALYTICS & ML',
      title: 'Weighted Clustering & Validation',
      subtitle: 'Reproducible WKMedoids, W-Hierarchical & W-DBSCAN',
      metrics: 'Python · Scikit-learn · Streamlit',
    },
  ],
};

export const METHODOLOGY: Record<Locale, MethodologyStep[]> = {
  es: [
    {
      step: '01',
      title: 'Dominio y modelo de datos',
      description:
        'Analizo reglas de negocio, integridad histórica y casos borde antes de escribir endpoints para que el esquema en PostgreSQL soporte cambios sin parches.',
    },
    {
      step: '02',
      title: 'Contratos claros y concurrencia',
      description:
        'Construyo servicios desacoplados en Go, FastAPI o Spring Boot con roles bien definidos, manejo de concurrencia y respuestas predecibles.',
    },
    {
      step: '03',
      title: 'Evidencia y reproducibilidad',
      description:
        'En datos y ML valido limpieza, sensibilidad de pesos y métricas con suites automatizadas en lugar de notebooks sueltos imposibles de repetir.',
    },
    {
      step: '04',
      title: 'Documentación viva',
      description:
        'Automatizo la generación de Swagger/OpenAPI con git hooks y mantengo READMEs claros para que cualquier equipo integre sin fricción.',
    },
  ],
  en: [
    {
      step: '01',
      title: 'Domain & data model first',
      description:
        'I map business rules, historical integrity, and edge cases up front so PostgreSQL schemas evolve cleanly without fragile hotfixes.',
    },
    {
      step: '02',
      title: 'Explicit contracts & concurrency',
      description:
        'I build decoupled services in Go, FastAPI, or Spring Boot with strict RBAC, safe concurrency handling, and predictable JSON contracts.',
    },
    {
      step: '03',
      title: 'Evidence & reproducibility',
      description:
        'In data and ML projects I validate cleaning, weight sensitivity, and metrics via automated test harnesses rather than ad-hoc notebooks.',
    },
    {
      step: '04',
      title: 'Living documentation',
      description:
        'I automate OpenAPI/Swagger updates via Git hooks and write reproducible setup guides so teammates integrate without friction.',
    },
  ],
};

export const SITE_COPY = {
  es: {
    metaTitle: 'Pablo Limachi · Backend & Data Engineering',
    metaDescription:
      'Portafolio de ingeniería de Pablo Limachi — APIs REST en Go, FastAPI y Spring Boot, arquitectura en PostgreSQL y ciencia de datos aplicada.',
    topBar: {
      status: 'Estado: Disponible para roles Backend & Data · Remoto (UTC-4)',
      cvShort: 'CV PDF (1 pág.)',
    },
    nav: {
      projects: 'Proyectos',
      experience: 'Experiencia',
      stack: 'Stack',
      methodology: 'Proceso',
      contact: 'Contacto',
      cta: 'Hablemos',
    },
    hero: {
      badge: 'BACKEND ENGINEERING · DATA SCIENCE · BOLIVIA',
      line1: 'Arquitectura backend',
      swapWord: 'sólida',
      line2: 'y ciencia de datos real.',
      proximityLead:
        'Construyo APIs REST en Go, FastAPI y Spring Boot, diseño esquemas relacionales en PostgreSQL y desarrollo pipelines reproducibles de análisis y clustering.',
      primaryCta: 'Ver casos de estudio',
      secondaryCta: 'Descargar CV',
      checks: [
        'APIs activas en producción (Go + PostgreSQL)',
        'Experiencia en ENDE Transmisión (ERP PXP)',
        'Google Data Analytics Certificate (2026)',
        'Inglés EF SET C1 (64/100 verificable)',
      ],
      stackCaption: 'ARQUITECTURA DE CAPAS · PASA EL CURSOR PARA INSPECCIONAR',
    },
    quickNav: {
      label: '¿QUÉ QUIERES EXPLORAR?',
      cards: [
        {
          title: 'Casos de estudio',
          subtitle: 'Atrevida Fit, ElectoCluster y Drawwwy',
          href: '#proyectos',
        },
        {
          title: 'Experiencia real',
          subtitle: 'ENDE Transmisión, Freelance y Neustart',
          href: '#experiencia',
        },
        {
          title: 'Stack por dominio',
          subtitle: 'Go, FastAPI, PostgreSQL y Scikit-learn',
          href: '#stack',
        },
        {
          title: 'Descarga directa CV',
          subtitle: 'Formato ATS limpio en 1 sola página',
          href: PROFILE.cvPath,
          external: true,
        },
      ],
    },
    projectsSection: {
      kicker: 'CASOS DE ESTUDIO & SISTEMAS CONSTRUIDOS',
      titleStart: 'Ingeniería probada en',
      titleUnderline: 'proyectos reales.',
      description:
        'Sistemas en producción, investigación aplicada de datos y plataformas backend. Filtra por área, abre la vista rápida o entra al caso de estudio interactivo completo.',
      filters: {
        all: 'Todos los proyectos',
        'go-prod': 'Producción & Go',
        'data-ml': 'Data Science & ML',
        'backend-platforms': 'Spring & Django',
      },
      quickView: 'Vista rápida',
      fullCaseStudy: 'Caso de estudio',
      inspectOverlay: 'Inspeccionar proyecto ↗',
      screensLabel: 'capturas',
      demoLabel: 'Demo en vivo',
      codeLabel: 'Código',
      backLabel: 'Backend',
      frontLabel: 'Frontend',
      modalClose: 'Cerrar vista previa',
    },
    caseStudyPage: {
      backToHome: 'Volver a todos los proyectos',
      problemTitle: 'Contexto y problema',
      architectureTitle: 'Arquitectura general',
      diagramTitle: 'Diagrama de arquitectura interactivo',
      diagramHint: 'Haz clic en cualquier nodo para inspeccionar responsabilidades, decisiones y tecnologías.',
      apiTitle: 'Inspector interactivo OpenAPI',
      apiHint: 'Contratos reales de AtrevidaBack (Go + Gin + PostgreSQL) con payloads, respuestas y comando curl.',
      decisionsTitle: 'Decisiones técnicas y trade-offs',
      outcomesTitle: 'Resultados y evidencia verificable',
      nextProject: 'Siguiente caso de estudio',
    },
    experienceSection: {
      kicker: 'TRAYECTORIA & CREDENCIALES',
      titleStart: 'Experiencia práctica del dato al',
      titleAccent: 'sistema empresarial.',
      bio1: 'Egresado de Ingeniería Informática por la Universidad Mayor de San Simón (UMSS) y Técnico en Programación de Aplicaciones (UCB). Trabajo construyendo servicios backend mantenibles, modelando datos relacionales y optimizando cargas en entornos empresariales.',
      bio2: 'Combino desarrollo en Go, FastAPI y Spring Boot con certificación en Google Data Analytics y experimentación reproducible de clustering ponderado en Python.',
      timelineHeading: 'Experiencia laboral',
      educationHeading: 'Formación académica',
      certCardBadge: 'CREDENCIALES VERIFICABLES',
      certCardTitle: 'Datos & Comunicación Internacional',
      educationItems: [
        {
          title: 'Ingeniería Informática (Egresado)',
          institution: 'Universidad Mayor de San Simón (UMSS) · Cochabamba',
          period: '2022 – 2026',
        },
        {
          title: 'Técnico en Programación de Aplicaciones',
          institution: 'Universidad Católica Boliviana San Pablo (UCB)',
          period: '2019',
        },
      ],
      verifyLabel: 'Verificar certificado ↗',
    },
    stackSection: {
      kicker: 'STACK TECNOLÓGICO',
      titleStart: 'Herramientas organizadas por',
      titleUnderline: 'dominio técnico.',
      description:
        'Agrupadas según el rol que cumplen en arquitectura real: construcción de APIs, bases de datos relacionales, ciencia de datos e infraestructura.',
    },
    methodologySection: {
      kicker: 'FORMA DE TRABAJO',
      titleStart: 'De las reglas de negocio al',
      titleUnderline: 'despliegue documentado.',
      description:
        'Proceso estructurado para entregar backends predecibles y análisis de datos que cualquier miembro del equipo pueda auditar y mantener.',
    },
    contactSection: {
      kicker: 'CONTACTO DIRECTO',
      titleStart: '¿Buscas un perfil sólido en',
      titleUnderline: 'Backend o Datos?',
      description:
        'Disponible para integrarme a equipos de ingeniería en modalidad remota o híbrida, aportando en Go, Python (FastAPI / Data Science), Spring Boot y PostgreSQL.',
      darkCardBadge: 'DISPONIBILIDAD INMEDIATA',
      darkCardTitle: 'Contacto directo sin intermediarios',
      darkCardCopy: 'Escríbeme por correo o LinkedIn para conversar sobre vacantes, pruebas técnicas o proyectos.',
      emailCta: 'Enviar correo directo',
      cvCta: 'Descargar CV (PDF 1 pág.)',
      metaLocation: 'Ubicación base',
      metaLocationValue: 'Cochabamba, Bolivia · Remoto (UTC-4)',
      metaLangs: 'Idiomas de trabajo',
      metaLangsValue: 'Español (Nativo) · Inglés C1 (EF SET 64/100)',
      metaFocus: 'Especialidad',
      metaFocusValue: 'Backend APIs · PostgreSQL · Data Science & Analytics',
    },
    footer: {
      tagline: 'Ingeniero Informático enfocado en arquitectura backend, bases de datos relacionales y ciencia de datos reproducible.',
      navTitle: 'Navegación',
      linksTitle: 'Perfiles y documentos',
      copyright: 'Construido con Astro, TypeScript y Tailwind CSS.',
      backToTop: 'Volver arriba ↑',
    },
  },
  en: {
    metaTitle: 'Pablo Limachi · Backend & Data Engineering',
    metaDescription:
      'Engineering portfolio of Pablo Limachi — REST APIs in Go, FastAPI & Spring Boot, PostgreSQL data modeling, and applied data science.',
    topBar: {
      status: 'Status: Open to Backend & Data roles · Remote (UTC-4)',
      cvShort: 'Résumé PDF (1p)',
    },
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      stack: 'Stack',
      methodology: 'Process',
      contact: 'Contact',
      cta: 'Let’s talk',
    },
    hero: {
      badge: 'BACKEND ENGINEERING · DATA SCIENCE · BOLIVIA',
      line1: 'Resilient backend',
      swapWord: 'systems',
      line2: '& applied data science.',
      proximityLead:
        'I build REST APIs in Go, FastAPI, and Spring Boot, design relational schemas in PostgreSQL, and engineer reproducible analytics and clustering pipelines.',
      primaryCta: 'Explore case studies',
      secondaryCta: 'Download résumé',
      checks: [
        'Live production APIs (Go + PostgreSQL)',
        'ENDE Transmisión experience (PXP ERP)',
        'Google Data Analytics Certificate (2026)',
        'EF SET C1 English (64/100 verifiable)',
      ],
      stackCaption: 'LAYERED ARCHITECTURE · HOVER TO INSPECT',
    },
    quickNav: {
      label: 'WHAT WOULD YOU LIKE TO EXPLORE?',
      cards: [
        {
          title: 'Case studies',
          subtitle: 'Atrevida Fit, ElectoCluster & Drawwwy',
          href: '#proyectos',
        },
        {
          title: 'Work experience',
          subtitle: 'ENDE Transmisión, Freelance & Neustart',
          href: '#experiencia',
        },
        {
          title: 'Domain tech stack',
          subtitle: 'Go, FastAPI, PostgreSQL & Scikit-learn',
          href: '#stack',
        },
        {
          title: 'One-page résumé',
          subtitle: 'Clean ATS-ready PDF download',
          href: PROFILE.cvPathEn,
          external: true,
        },
      ],
    },
    projectsSection: {
      kicker: 'CASE STUDIES & ENGINEERED SYSTEMS',
      titleStart: 'Proven engineering across',
      titleUnderline: 'real-world systems.',
      description:
        'Production backends, applied data science suites, and relational platforms. Filter by track, open a quick preview, or dive into the interactive case study.',
      filters: {
        all: 'All projects',
        'go-prod': 'Production & Go',
        'data-ml': 'Data Science & ML',
        'backend-platforms': 'Spring & Django',
      },
      quickView: 'Quick view',
      fullCaseStudy: 'Case study',
      inspectOverlay: 'Inspect project ↗',
      screensLabel: 'screens',
      demoLabel: 'Live site',
      codeLabel: 'Code',
      backLabel: 'Backend',
      frontLabel: 'Frontend',
      modalClose: 'Close preview',
    },
    caseStudyPage: {
      backToHome: 'Back to all projects',
      problemTitle: 'Context & problem',
      architectureTitle: 'System architecture',
      diagramTitle: 'Interactive architecture diagram',
      diagramHint: 'Click any node to inspect its responsibilities, technical decisions, and stack.',
      apiTitle: 'Interactive OpenAPI inspector',
      apiHint: 'Real contracts from AtrevidaBack (Go + Gin + PostgreSQL) with payloads, responses, and curl snippets.',
      decisionsTitle: 'Key technical decisions & trade-offs',
      outcomesTitle: 'Outcomes & verifiable evidence',
      nextProject: 'Next case study',
    },
    experienceSection: {
      kicker: 'EXPERIENCE & CREDENTIALS',
      titleStart: 'Hands-on delivery from data to',
      titleAccent: 'enterprise systems.',
      bio1: 'Computer Engineering graduate from Universidad Mayor de San Simón (UMSS) and Application Programming Technician (UCB), focused on maintainable backend services, relational modeling, and batch data optimization.',
      bio2: 'I combine Go, FastAPI, and Spring Boot delivery with the Google Data Analytics Professional Certificate and reproducible weighted clustering research in Python.',
      timelineHeading: 'Work experience',
      educationHeading: 'Education',
      certCardBadge: 'VERIFIABLE CREDENTIALS',
      certCardTitle: 'Data Analytics & Global Communication',
      educationItems: [
        {
          title: 'Computer Engineering (Graduate)',
          institution: 'Universidad Mayor de San Simón (UMSS) · Cochabamba',
          period: '2022 – 2026',
        },
        {
          title: 'Application Programming Technician',
          institution: 'Universidad Católica Boliviana San Pablo (UCB)',
          period: '2019',
        },
      ],
      verifyLabel: 'Verify credential ↗',
    },
    stackSection: {
      kicker: 'TECH STACK',
      titleStart: 'Tools structured by',
      titleUnderline: 'engineering domain.',
      description:
        'Organized by architectural responsibility: API engineering, relational persistence, data science/BI, and delivery tooling.',
    },
    methodologySection: {
      kicker: 'ENGINEERING PROCESS',
      titleStart: 'From business invariants to',
      titleUnderline: 'documented deployment.',
      description:
        'A disciplined workflow built around clean schemas, explicit API contracts, and reproducible data validation.',
    },
    contactSection: {
      kicker: 'DIRECT CONTACT',
      titleStart: 'Looking for a strong engineer in',
      titleUnderline: 'Backend or Data?',
      description:
        'Available for remote or hybrid engineering teams contributing across Go, Python (FastAPI / Data Science), Spring Boot, and PostgreSQL.',
      darkCardBadge: 'OPEN TO OPPORTUNITIES',
      darkCardTitle: 'Direct contact, zero friction',
      darkCardCopy: 'Reach out via email or LinkedIn to discuss engineering roles, technical interviews, or collaborations.',
      emailCta: 'Send direct email',
      cvCta: 'Download résumé (1p PDF)',
      metaLocation: 'Base location',
      metaLocationValue: 'Cochabamba, Bolivia · Remote (UTC-4)',
      metaLangs: 'Working languages',
      metaLangsValue: 'Spanish (Native) · English C1 (EF SET 64/100)',
      metaFocus: 'Core focus',
      metaFocusValue: 'Backend APIs · PostgreSQL · Data Science & Analytics',
    },
    footer: {
      tagline: 'Computer Engineer specializing in backend architecture, relational databases, and reproducible data science.',
      navTitle: 'Navigation',
      linksTitle: 'Profiles & résumé',
      copyright: 'Engineered with Astro, TypeScript, and Tailwind CSS.',
      backToTop: 'Back to top ↑',
    },
  },
} as const;

export const EXPERIENCE: Record<Locale, ExperienceItem[]> = {
  es: [
    {
      period: 'Jun 2026 – Ago 2026',
      duration: '3 meses',
      role: 'Ayudante de Desarrollo de Software — Pasantía',
      company: 'ENDE Transmisión',
      location: 'Cochabamba, Bolivia',
      summary:
        'Desarrollo y mantenimiento de sistemas complementarios utilizando FastAPI, Go, React y Expo; análisis de lógica de negocio sobre un sistema ERP empresarial (PXP), administración de PostgreSQL y optimización de procesos de carga y procesamiento de datos.',
      stack: ['FastAPI', 'Go', 'PostgreSQL', 'ERP PXP', 'React', 'Expo'],
      highlight: true,
    },
    {
      period: 'Jul 2025 – Dic 2025',
      duration: '6 meses',
      role: 'Junior Backend Developer — Freelance',
      company: 'Proyectos Remotos',
      location: 'Remoto · Cochabamba',
      summary:
        'Desarrollo y adaptación de servicios backend en Spring Boot y Express, diseño/mantenimiento de bases de datos relacionales PostgreSQL y MySQL, y optimización de flujos de carga y procesamiento de datos por lotes.',
      stack: ['Spring Boot', 'Express', 'PostgreSQL', 'MySQL', 'Batch Processing'],
    },
    {
      period: 'Mar 2022 – Jun 2022',
      duration: '4 meses',
      role: 'Desarrollador de Software Junior — Pasantía',
      company: 'Neustart',
      location: 'Cochabamba, Bolivia',
      summary:
        'Análisis de requerimientos funcionales, modelado relacional de bases de datos y programación de consultas SQL y procedimientos almacenados.',
      stack: ['SQL', 'Modelado Relacional', 'Stored Procedures'],
    },
  ],
  en: [
    {
      period: 'Jun 2026 – Aug 2026',
      duration: '3 months',
      role: 'Software Development Intern',
      company: 'ENDE Transmisión',
      location: 'Cochabamba, Bolivia',
      summary:
        'Built and maintained complementary systems using FastAPI, Go, React, and Expo; analyzed business logic on an enterprise ERP (PXP), managed PostgreSQL schemas, and optimized data loading and processing pipelines.',
      stack: ['FastAPI', 'Go', 'PostgreSQL', 'PXP ERP', 'React', 'Expo'],
      highlight: true,
    },
    {
      period: 'Jul 2025 – Dec 2025',
      duration: '6 months',
      role: 'Junior Backend Developer — Freelance',
      company: 'Remote Client Work',
      location: 'Remote · Cochabamba',
      summary:
        'Developed and adapted backend services in Spring Boot and Express, maintained PostgreSQL and MySQL databases, and optimized batch data loading and processing workflows.',
      stack: ['Spring Boot', 'Express', 'PostgreSQL', 'MySQL', 'Batch Processing'],
    },
    {
      period: 'Mar 2022 – Jun 2022',
      duration: '4 months',
      role: 'Junior Software Developer — Intern',
      company: 'Neustart',
      location: 'Cochabamba, Bolivia',
      summary:
        'Requirements analysis, relational database modeling, and SQL query and stored-procedure development.',
      stack: ['SQL', 'Relational Modeling', 'Stored Procedures'],
    },
  ],
};

export const CERTIFICATIONS: Record<Locale, CertificationItem[]> = {
  es: [
    {
      date: 'Oct 2026',
      title: 'Google Data Analytics Professional Certificate',
      issuer: 'Google · Coursera',
      detail: 'SQL, Python, limpieza y transformación de datos, visualización y casos de estudio.',
    },
    {
      date: 'Sept 2026',
      title: 'EF SET English Certificate — C1 (64/100)',
      issuer: 'EF Standard English Test · Competencia laboral B1–B2',
      detail: 'Evaluación internacional verificable de comprensión lectora y auditiva.',
      url: 'https://cert.efset.org/24R8dq',
    },
  ],
  en: [
    {
      date: 'Oct 2026',
      title: 'Google Data Analytics Professional Certificate',
      issuer: 'Google · Coursera',
      detail: 'SQL, Python, data cleaning, analysis, visualization, and capstone case studies.',
    },
    {
      date: 'Sep 2026',
      title: 'EF SET English Certificate — C1 (64/100)',
      issuer: 'EF Standard English Test · Working proficiency B1–B2',
      detail: 'Verifiable international assessment of reading and listening comprehension.',
      url: 'https://cert.efset.org/24R8dq',
    },
  ],
};

export const STACK_CATEGORIES: Record<Locale, StackCategory[]> = {
  es: [
    {
      title: 'Backend & APIs',
      subtitle: 'Servicios REST, concurrencia, autenticación y sistemas ERP',
      items: [
        { name: 'Go (Gin)', level: 'Producción', detail: 'APIs REST, concurrencia & Swaggo', primary: true },
        { name: 'Python (FastAPI)', level: 'Producción', detail: 'Servicios ágiles & sistemas ENDE', primary: true },
        { name: 'Java (Spring Boot)', level: 'Avanzado', detail: 'Arquitectura en capas & DTOs', primary: true },
        { name: 'Django / Express', level: 'Aplicado', detail: 'APIs geolocalizadas & servicios web' },
      ],
    },
    {
      title: 'Bases de Datos & Procesamiento',
      subtitle: ' Integridad relacional, snapshots históricos y cargas por lotes',
      items: [
        { name: 'PostgreSQL', level: 'Principal', detail: 'Modelado, índices, snapshots & funciones', primary: true },
        { name: 'SQL & Batch', level: 'Avanzado', detail: 'Consultas complejas & carga por lotes', primary: true },
        { name: 'MySQL / SQL Server', level: 'Avanzado', detail: 'Mantenimiento relacional & migraciones' },
        { name: 'MongoDB', level: 'Intermedio', detail: 'Colecciones documentales' },
      ],
    },
    {
      title: 'Data Science & Analytics',
      subtitle: 'Clustering ponderado, sensibilidad de parámetros y BI',
      items: [
        { name: 'Pandas & NumPy', level: 'Principal', detail: 'Limpieza, imputación & detección IQR', primary: true },
        { name: 'Scikit-learn', level: 'Avanzado', detail: 'WKMedoids, W-Hierarchical & W-DBSCAN', primary: true },
        { name: 'Streamlit', level: 'Avanzado', detail: 'Interfaces analíticas reproducibles', primary: true },
        { name: 'Power BI & Tableau', level: 'Aplicado', detail: 'Dashboards e indicadores ejecutivos' },
      ],
    },
    {
      title: 'Calidad, Dev & Clientes',
      subtitle: 'Contratos vivos, control de versiones e interfaces modernas',
      items: [
        { name: 'OpenAPI / Swagger', level: 'Principal', detail: 'Automatizado con pre-commit hooks', primary: true },
        { name: 'Git & Linux', level: 'Avanzado', detail: 'Flujos por ramas, hooks & despliegue', primary: true },
        { name: 'Docker & Postman', level: 'Aplicado', detail: 'Entornos reproducibles & pruebas API' },
        { name: 'React, TS & Expo', level: 'Aplicado', detail: 'Integración full-stack web y móvil' },
      ],
    },
  ],
  en: [
    {
      title: 'Backend & APIs',
      subtitle: 'REST services, concurrency, auth & enterprise ERP workflows',
      items: [
        { name: 'Go (Gin)', level: 'Production', detail: 'REST APIs, concurrency & Swaggo', primary: true },
        { name: 'Python (FastAPI)', level: 'Production', detail: 'High-speed services & ENDE tooling', primary: true },
        { name: 'Java (Spring Boot)', level: 'Advanced', detail: 'Layered architecture & DTO contracts', primary: true },
        { name: 'Django / Express', level: 'Applied', detail: 'Geolocation APIs & web services' },
      ],
    },
    {
      title: 'Databases & Data Processing',
      subtitle: 'Relational integrity, historical snapshots & batch jobs',
      items: [
        { name: 'PostgreSQL', level: 'Core', detail: 'Modeling, indexing, snapshots & procs', primary: true },
        { name: 'SQL & Batch', level: 'Advanced', detail: 'Query tuning & batch pipelines', primary: true },
        { name: 'MySQL / SQL Server', level: 'Advanced', detail: 'Relational schemas & maintenance' },
        { name: 'MongoDB', level: 'Intermediate', detail: 'Document data stores' },
      ],
    },
    {
      title: 'Data Science & Analytics',
      subtitle: 'Weighted clustering, parameter sensitivity & BI',
      items: [
        { name: 'Pandas & NumPy', level: 'Core', detail: 'Cleaning, imputation & IQR outliers', primary: true },
        { name: 'Scikit-learn', level: 'Advanced', detail: 'WKMedoids, W-Hierarchical & W-DBSCAN', primary: true },
        { name: 'Streamlit', level: 'Advanced', detail: 'Interactive reproducible ML suites', primary: true },
        { name: 'Power BI & Tableau', level: 'Applied', detail: 'Business dashboards & reporting' },
      ],
    },
    {
      title: 'Quality, Dev & Clients',
      subtitle: 'Living API contracts, Git automation & modern UI clients',
      items: [
        { name: 'OpenAPI / Swagger', level: 'Core', detail: 'Auto-synced via Git hooks', primary: true },
        { name: 'Git & Linux', level: 'Advanced', detail: 'Branch workflows, hooks & servers', primary: true },
        { name: 'Docker & Postman', level: 'Applied', detail: 'Containerized setups & API testing' },
        { name: 'React, TS & Expo', level: 'Applied', detail: 'Web and mobile client integration' },
      ],
    },
  ],
};

export const PROJECTS: Record<Locale, ProjectCaseStudy[]> = {
  es: [
    {
      slug: 'atrevida-fit',
      order: '01',
      category: 'go-prod',
      title: 'Atrevida Fit',
      badge: 'Producción · Go',
      role: 'Backend Developer',
      period: 'Abr 2026 – Presente',
      featured: true,
      summary:
        'API REST en producción (Go + Gin + PostgreSQL) que reemplazó Google Sheets para gestionar reservas multi-local, tratamientos, pagos, combos con snapshots e información histórica.',
      highlights: [
        'Migración operativa de Google Sheets a PostgreSQL con snapshots de precios en promociones.',
        'RBAC (admin_sys), borrado lógico y hooks Git que regeneran Swagger en cada commit.',
        'Optimización de consultas y procedimientos para calendario multi-sede.',
      ],
      tech: ['Go', 'Gin', 'PostgreSQL', 'Swagger', 'Git Hooks'],
      live: 'https://www.atrevida.fit/',
      github: 'https://github.com/Oxtrum/AtrevidaBack',
      previews: [
        {
          label: 'Sitio en producción',
          src: '/previews/atrevida-fit.png',
          caption: 'atrevida.fit — plataforma en producción conectada a la API REST en Go + PostgreSQL.',
        },
      ],
      problem:
        'La operación de citas, catálogo y promociones dependía de Google Sheets, generando riesgo de inconsistencias entre múltiples locales y dificultando el seguimiento histórico de precios cuando un combo o tratamiento cambiaba.',
      architectureSummary:
        'API REST modular en Go con Gin sobre PostgreSQL que separa rutas activas (/bd/*) de endpoints legacy deprecados, protege mutaciones con RBAC (admin_sys) y automatiza OpenAPI dentro del flujo Git.',
      decisions: [
        {
          title: 'Snapshots en promociones en lugar de referencias mutables',
          detail:
            'Al crear o actualizar un combo se persiste el snapshot de servicios y políticas de precio, evitando que cambios futuros alteren reservas o reportes históricos.',
        },
        {
          title: 'Borrado lógico (soft delete) y trazabilidad operativa',
          detail:
            'DELETE /bd/combos/:id desactiva lógicamente las promociones para mantener integridad referencial en reservas pasadas.',
        },
        {
          title: 'Swagger sincronizado vía Git Hooks (.githooks/)',
          detail:
            'Hooks versionados pre-commit y pre-push regeneran automáticamente docs/ con swaggo y bloquean pushes desactualizados.',
        },
      ],
      outcomes: [
        'API activa en producción respaldando atrevida.fit con contratos OpenAPI siempre sincronizados.',
        'Transición limpia desde Google Sheets hacia almacenamiento relacional en PostgreSQL.',
        'Reglas explícitas en el repositorio (AGENTS.md) para mantener disciplina de documentación.',
      ],
      diagram: {
        caption: 'Topología de producción · Atrevida Fit',
        nodes: [
          {
            id: 'web',
            label: 'Cliente Web',
            sublabel: 'atrevida.fit',
            layer: 'client',
            summary: 'Plataforma web pública que consume catálogo, combos activos y calendario de reservas.',
            decisions: ['Integración desacoplada guiada por especificación OpenAPI autogenerada.'],
            tech: ['HTTPS', 'REST JSON'],
          },
          {
            id: 'api',
            label: 'API Go + Gin',
            sublabel: 'AtrevidaBack',
            layer: 'service',
            summary: 'Motor de negocio para reservas, locales, tratamientos, promociones y control admin_sys.',
            decisions: [
              'Frontera explícita entre rutas /bd/* y endpoints legacy.',
              'Middleware RBAC para proteger escritura administrativa.',
            ],
            tech: ['Go', 'Gin', 'RBAC admin_sys'],
          },
          {
            id: 'db',
            label: 'PostgreSQL',
            sublabel: 'Modelo relacional',
            layer: 'data',
            summary: 'Esquema normalizado de reservas, pagos, locales y snapshots históricos de promociones.',
            decisions: [
              'Snapshots inmutables de servicios y totales en combos.',
              'Soft delete para preservar auditoría histórica.',
            ],
            tech: ['PostgreSQL', 'SQL', 'Snapshots'],
          },
          {
            id: 'hooks',
            label: 'Swagger + Git Hooks',
            sublabel: '.githooks + swaggo',
            layer: 'ops',
            summary: 'Automatización en commit y push que mantiene /swagger/index.html siempre fiel al código.',
            decisions: [
              'pre-commit regenera docs/ y la versiona.',
              'pre-push impide subir cambios con contratos desfasados.',
            ],
            tech: ['Swaggo', 'OpenAPI', 'Git Hooks'],
          },
        ],
        edges: [
          { from: 'web', to: 'api', label: 'REST JSON' },
          { from: 'api', to: 'db', label: 'SQL / Transacciones' },
          { from: 'hooks', to: 'api', label: 'Valida OpenAPI' },
        ],
      },
      apiEndpoints: [
        {
          method: 'GET',
          path: '/bd/reservas/calendario',
          auth: 'Public',
          summary: 'Consulta disponibilidad y agenda consolidada de reservas por fecha y local.',
          queryOrBody: '?local_id=1&desde=2026-09-01&hasta=2026-09-07',
          responseStatus: 200,
          responseExample: `{
  "local_id": 1,
  "rango": { "desde": "2026-09-01", "hasta": "2026-09-07" },
  "reservas": [
    { "id": 142, "fecha": "2026-09-02", "hora": "10:30", "estado": "confirmada" }
  ]
}`,
          curlExample: 'curl -s "https://api.atrevida.fit/bd/reservas/calendario?local_id=1&desde=2026-09-01"',
          engineeringNote: 'Reemplazó lecturas lentas contra Google Sheets por consultas indexadas en PostgreSQL.',
        },
        {
          method: 'GET',
          path: '/bd/combos/:id',
          auth: 'Public',
          summary: 'Devuelve una promoción activa junto con sus locales habilitados y snapshot de servicios.',
          responseStatus: 200,
          responseExample: `{
  "id": 18,
  "nombre": "Pack Reductor 6 Sesiones",
  "activo": true,
  "precio_total": 680.0,
  "locales": [{ "id": 1, "nombre": "Sede Central" }],
  "servicios_snapshot": [
    { "servicio_id": 4, "nombre": "Cavitación", "sesiones": 6 }
  ]
}`,
          curlExample: 'curl -s "https://api.atrevida.fit/bd/combos/18"',
          engineeringNote: 'El snapshot evita inconsistencias si el precio base de un servicio cambia después.',
        },
        {
          method: 'POST',
          path: '/bd/combos',
          auth: 'admin_sys',
          summary: 'Crea una promoción completa con sus locales asignados y recálculo de totales.',
          queryOrBody: `{
  "nombre": "Promo Primavera",
  "politica_precio": "fijo",
  "locales_ids": [1, 2],
  "servicios": [{ "servicio_id": 4, "cantidad": 3 }]
}`,
          responseStatus: 201,
          responseExample: `{
  "id": 24,
  "nombre": "Promo Primavera",
  "activo": true,
  "total_calculado": 420.0
}`,
          curlExample: 'curl -X POST "https://api.atrevida.fit/bd/combos" -H "Authorization: Bearer <admin_sys_token>" -H "Content-Type: application/json" -d \'{"nombre":"Promo Primavera"}\'',
          engineeringNote: 'Protegido por rol admin_sys; los endpoints PUT recalculan totales de forma atómica.',
        },
        {
          method: 'DELETE',
          path: '/bd/combos/:id',
          auth: 'admin_sys',
          summary: 'Desactiva lógicamente una promoción sin perder historial de reservas asociadas.',
          responseStatus: 200,
          responseExample: `{
  "id": 24,
  "activo": false,
  "mensaje": "Promoción desactivada lógicamente"
}`,
          curlExample: 'curl -X DELETE "https://api.atrevida.fit/bd/combos/24" -H "Authorization: Bearer <admin_sys_token>"',
          engineeringNote: 'Soft delete garantiza trazabilidad en reportes históricos y auditoría.',
        },
      ],
    },
    {
      slug: 'electocluster',
      order: '02',
      category: 'data-ml',
      title: 'ElectoCluster',
      badge: 'Data Science · UMSS',
      role: 'Data Science & ML Developer',
      period: '2025 – 2026',
      featured: true,
      summary:
        'Entorno de experimentación en Streamlit para segmentación electoral con ponderación demográfica sobre 1.706 registros y 28 variables del dataset LAPOP Bolivia 2023.',
      highlights: [
        'Comparativa reproducible de WKMedoids, W-Hierarchical Clustering y W-DBSCAN.',
        'Pipeline configurable (limpieza, imputación, outliers IQR y sensibilidad de pesos).',
        'Suite automatizada validate_iteration5.py y perfiles semánticos en puntos porcentuales.',
      ],
      tech: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit', 'Clustering'],
      github: 'https://github.com/PHansLM/electocluster',
      previews: [
        {
          label: 'Inicio',
          src: '/previews/electocluster-home-light.jpg',
          caption: 'Flujo de 5 etapas sobre LAPOP Bolivia 2023 (1.706 registros · 28 variables · 3 algoritmos).',
        },
        {
          label: 'Pipeline',
          src: '/previews/electocluster-pipeline-light.png',
          caption: 'Configuración interactiva de limpieza, imputación, feature engineering y outliers (IQR).',
        },
        {
          label: 'Distribución',
          src: '/previews/electocluster-distribucion-light.png',
          caption: 'Comparativa categórica por cluster frente al total analizado con diferencia en puntos porcentuales.',
        },
        {
          label: 'Medias',
          src: '/previews/electocluster-medias-light.png',
          caption: 'Estadísticas descriptivas por cluster y diferencia de medias frente a la población total.',
        },
      ],
      problem:
        'Los algoritmos de clustering estándar tratan todas las variables por igual y producen rankings engañosos al mezclar métodos de partición con métodos basados en densidad y ruido (DBSCAN) sobre encuestas reales con valores faltantes.',
      architectureSummary:
        'Pipeline modular en Python (preprocesamiento, ponderación, clustering y reportería) expuesto en una interfaz Streamlit de 5 etapas con trazabilidad completa y suite automatizada de validación.',
      decisions: [
        {
          title: 'Sin ranking global engañoso entre métricas incompatibles',
          detail:
            'W-DBSCAN conserva su propio espacio y porcentaje de ruido; la interfaz reporta cobertura y ruido con transparencia metodológica.',
        },
        {
          title: 'Validación reproducible (validate_iteration5.py)',
          detail:
            'Modos --quick, --sample, --full y --streamlit verifican contratos de módulos, sensibilidad de pesos y carga de vistas.',
        },
        {
          title: 'Perfiles semánticos legibles para toma de decisiones',
          detail:
            'Traduce cada cluster en diferencias en puntos porcentuales y desviación de medias frente al total poblacional.',
        },
      ],
      outcomes: [
        'Trabajo de Grado UMSS 2026 con evidencia reproducible sobre 1.706 registros reales de LAPOP.',
        'Interfaz completa en Streamlit con exportación de baterías canónicas en results/suites/.',
        'Experimentos documentados de sensibilidad de pesos con métricas ARI, geometrías y cobertura.',
      ],
      diagram: {
        caption: 'Pipeline experimental · ElectoCluster',
        nodes: [
          {
            id: 'lapop',
            label: 'LAPOP Bolivia 2023',
            sublabel: '1.706 reg · 28 vars',
            layer: 'data',
            summary: 'Encuesta oficial del Barómetro de las Américas procesada desde archivo .dta sin versionar datos sensibles.',
            decisions: ['Separación estricta entre data/raw y data/processed.'],
            tech: ['LAPOP .dta', 'CSV'],
          },
          {
            id: 'prep',
            label: 'Preprocesamiento',
            sublabel: 'Limpieza + IQR',
            layer: 'service',
            summary: 'Validación de rangos, imputación de faltantes, índices compuestos y detección IQR.',
            decisions: ['Los outliers se señalan en el reporte sin borrarlos silenciosamente.'],
            tech: ['Pandas', 'NumPy', 'IQR'],
          },
          {
            id: 'cluster',
            label: 'Motor Ponderado',
            sublabel: '3 algoritmos',
            layer: 'service',
            summary: 'Ejecución individual o batería canónica con WKMedoids, W-Hierarchical y W-DBSCAN.',
            decisions: ['Análisis de sensibilidad de pesos fijando hiperparámetros.'],
            tech: ['Scikit-learn', 'WKMedoids', 'W-DBSCAN'],
          },
          {
            id: 'ui',
            label: 'Streamlit + Suite',
            sublabel: '5 vistas + tests',
            layer: 'client',
            summary: 'Explorador visual de perfiles electorales respaldado por validate_iteration5.py.',
            decisions: ['Verificación automatizada de contratos y resultados canónicos.'],
            tech: ['Streamlit', 'validate_iteration5.py'],
          },
        ],
        edges: [
          { from: 'lapop', to: 'prep', label: 'Ingesta' },
          { from: 'prep', to: 'cluster', label: 'Matriz ponderada' },
          { from: 'cluster', to: 'ui', label: 'Perfiles y métricas' },
        ],
      },
    },
    {
      slug: 'drawwwy',
      order: '03',
      category: 'go-prod',
      title: 'Drawwwy',
      badge: 'Desplegado · Go',
      role: 'Backend Developer',
      period: 'Jun 2026 – Presente',
      featured: true,
      summary:
        'Plataforma web para diseñar arquitecturas y diagramas visuales, respaldada por API REST en Go con control de concurrencia, PostgreSQL y Google OAuth.',
      highlights: [
        'Manejo de concurrencia y persistencia relacional de tableros en Go + PostgreSQL.',
        'Autenticación con Google OAuth 2.0 y separación limpia entre repos Back/Front.',
        'Optimización de consultas y componentes backend orientados a baja latencia.',
      ],
      tech: ['Go', 'PostgreSQL', 'Concurrencia', 'Google OAuth', 'React'],
      live: 'https://drawwwy.vercel.app/',
      githubBack: 'https://github.com/Oxtrum/Drawwwy-Back',
      githubFront: 'https://github.com/Oxtrum/Drawwwy-Front',
      previews: [
        {
          label: 'App desplegada',
          src: '/previews/drawwwy.png',
          caption: 'drawwwy.vercel.app — gestor de tableros conectado al backend en Go + PostgreSQL.',
        },
      ],
      problem:
        'Construir un backend ágil para un editor visual de diagramas que garantice consistencia ante guardados concurrentes y persistencia segura por cuenta.',
      architectureSummary:
        'Arquitectura desacoplada con cliente React en Vercel y API REST dedicada en Go conectada a PostgreSQL y Google OAuth.',
      decisions: [
        {
          title: 'Repositorios y despliegues independientes',
          detail: 'Drawwwy-Back (Go) y Drawwwy-Front (React) se comunican mediante contratos JSON explícitos.',
        },
        {
          title: 'Concurrencia y consultas optimizadas en Go',
          detail: 'Control de acceso concurrente a tableros y consultas SQL afinadas para carga inmediata.',
        },
      ],
      outcomes: [
        'Plataforma desplegada públicamente en drawwwy.vercel.app.',
        'Repositorios públicos separados para auditar tanto servidor en Go como cliente en React.',
      ],
      diagram: {
        caption: 'Arquitectura desacoplada · Drawwwy',
        nodes: [
          {
            id: 'front',
            label: 'Drawwwy Front',
            sublabel: 'React · Vercel',
            layer: 'client',
            summary: 'Editor visual interactivo de diagramas y panel de tableros por usuario.',
            decisions: ['Despliegue continuo independiente en Vercel.'],
            tech: ['React', 'Vercel'],
          },
          {
            id: 'oauth',
            label: 'Google OAuth',
            sublabel: 'Identidad 2.0',
            layer: 'ops',
            summary: 'Inicio de sesión federado sin almacenar credenciales sensibles locales.',
            decisions: ['Delegación segura de identidad a Google OAuth.'],
            tech: ['OAuth 2.0'],
          },
          {
            id: 'goback',
            label: 'Drawwwy Back',
            sublabel: 'Go REST API',
            layer: 'service',
            summary: 'Servicio en Go para sesiones, control de concurrencia y persistencia de tableros.',
            decisions: ['Manejo seguro de concurrencia y optimización de latencia.'],
            tech: ['Go', 'Concurrencia', 'REST'],
          },
          {
            id: 'pg',
            label: 'PostgreSQL',
            sublabel: 'Tableros & cuentas',
            layer: 'data',
            summary: 'Almacenamiento relacional de usuarios y estructura de diagramas.',
            decisions: ['Consultas optimizadas para lectura/escritura frecuente.'],
            tech: ['PostgreSQL'],
          },
        ],
        edges: [
          { from: 'front', to: 'oauth', label: 'Login' },
          { from: 'front', to: 'goback', label: 'REST JSON' },
          { from: 'goback', to: 'pg', label: 'SQL' },
        ],
      },
    },
    {
      slug: 'tucasa',
      order: '04',
      category: 'backend-platforms',
      title: 'TuCasa',
      badge: '8★ GitHub · Spring',
      role: 'Backend Developer',
      period: 'Ago – Dic 2025',
      featured: false,
      blueprintTag: 'SPRING BOOT // REAL ESTATE API',
      blueprintLines: [
        'POST /api/inmuebles  -> Publicación venta/alquiler',
        'POST /api/avaluos    -> Flujo formal de tasación',
        'GET  /api/historico  -> Serie histórica de precios',
      ],
      summary:
        'Plataforma web inmobiliaria con registro de ofertas, solicitudes de avalúo e inteligencia de precios históricos sobre Spring Boot y PostgreSQL.',
      highlights: [
        'Diseño de esquema relacional en PostgreSQL para inmuebles e históricos.',
        'API REST estandarizada en Spring Boot para mantenimiento y escalabilidad.',
        'Proyecto colaborativo destacado con 8 estrellas en GitHub.',
      ],
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API'],
      github: 'https://github.com/Frosmin/TuCasa',
      problem:
        'Centralizar publicaciones de venta y alquiler inmobiliario incorporando solicitudes de avalúo y referencias objetivas de precios históricos.',
      architectureSummary:
        'API REST en Java/Spring Boot conectada a PostgreSQL y consumida por un frontend en Next.js/TypeScript.',
      decisions: [
        {
          title: 'Trazabilidad histórica desacoplada',
          detail: 'Conserva la evolución de precios incluso cuando las ofertas activas cambian o cierran.',
        },
        {
          title: 'Componentes estandarizados en Spring Boot',
          detail: 'Facilitó el desarrollo paralelo entre equipos de backend y frontend.',
        },
      ],
      outcomes: [
        '8 estrellas en GitHub y arquitectura limpia en capas.',
        'Soporte completo para publicaciones, avalúos y consulta histórica.',
      ],
    },
    {
      slug: 'pyground',
      order: '05',
      category: 'backend-platforms',
      title: 'Pyground',
      badge: 'Backend · Spring',
      role: 'Backend Developer',
      period: '2025',
      featured: false,
      blueprintTag: 'SPRING BOOT // EDTECH API',
      blueprintLines: [
        'GET  /api/gestiones  -> Cursos por semestre',
        'POST /api/materiales -> Recursos de programación',
        'POST /api/comentarios-> Hilos docente-estudiante',
      ],
      summary:
        'Plataforma educativa para organizar clases de programación, recursos didácticos, comentarios y avance separado por gestión académica.',
      highlights: [
        'Modelado relacional por gestión académica en PostgreSQL.',
        'Servicios REST modulares en Spring Boot para materiales y foros.',
        'Integración fluida con cliente web en TypeScript.',
      ],
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API'],
      github: 'https://github.com/Byskull2000/Pyground',
      problem:
        'Ordenar material didáctico y discusión técnica de cursos de programación sin mezclar semestres ni perder historial.',
      architectureSummary:
        'Servicios REST en Java/Spring Boot respaldados por PostgreSQL e integrados con frontend en TypeScript.',
      decisions: [
        {
          title: 'Aislamiento por gestión académica',
          detail: 'Permite reutilizar materias conservando intacto el historial de cada gestión.',
        },
      ],
      outcomes: [
        'Backend estable para seguimiento de clases, recursos y retroalimentación.',
      ],
    },
    {
      slug: 'fest-finder',
      order: '06',
      category: 'backend-platforms',
      title: 'Fest Finder',
      badge: 'Backend · Django',
      role: 'Backend Developer',
      period: 'Ago – Dic 2024',
      featured: false,
      blueprintTag: 'DJANGO // GEOLOCATION API',
      blueprintLines: [
        'GET  /api/eventos/cerca -> Búsqueda geolocalizada',
        'POST /api/verificacion  -> Validación de locales',
        'POST /api/resenas       -> Calificaciones con roles',
      ],
      summary:
        'Backend en Django y PostgreSQL para app móvil de descubrimiento de eventos con geolocalización en tiempo real, roles y verificación.',
      highlights: [
        'Autenticación por roles y verificación de establecimientos y usuarios.',
        'Integración de consultas geolocalizadas en tiempo real.',
        'Sistema de reseñas y gestión de eventos para cliente móvil.',
      ],
      tech: ['Python', 'Django', 'PostgreSQL', 'Geolocalización'],
      github: 'https://github.com/FestFinderTeam/FestFinder',
      problem:
        'Proveer a una aplicación móvil datos confiables y geolocalizados de eventos y locales con moderación de reseñas.',
      architectureSummary:
        'API REST en Python/Django sobre PostgreSQL consumida por cliente móvil.',
      decisions: [
        {
          title: 'Permisos separados por rol en la API',
          detail: 'Diferencia capacidades de usuarios finales, propietarios verificados y moderadores.',
        },
      ],
      outcomes: [
        'API completa para geolocalización, eventos, verificación y reseñas.',
      ],
    },
  ],
  en: [
    {
      slug: 'atrevida-fit',
      order: '01',
      category: 'go-prod',
      title: 'Atrevida Fit',
      badge: 'Production · Go',
      role: 'Backend Developer',
      period: 'Apr 2026 – Present',
      featured: true,
      summary:
        'Production REST API (Go + Gin + PostgreSQL) that replaced Google Sheets to manage multi-branch bookings, treatments, payments, promo snapshots, and historical records.',
      highlights: [
        'Migrated live operations from Google Sheets to PostgreSQL with promo pricing snapshots.',
        'RBAC (admin_sys), soft deletes, and Git hooks auto-regenerating Swagger docs.',
        'Query and procedure optimization for multi-location booking schedules.',
      ],
      tech: ['Go', 'Gin', 'PostgreSQL', 'Swagger', 'Git Hooks'],
      live: 'https://www.atrevida.fit/',
      github: 'https://github.com/Oxtrum/AtrevidaBack',
      previews: [
        {
          label: 'Live site',
          src: '/previews/atrevida-fit.png',
          caption: 'atrevida.fit — production web platform powered by the Go + PostgreSQL REST API.',
        },
      ],
      problem:
        'Appointments, catalog, and promotional combos previously relied on Google Sheets, creating consistency risks across branches and breaking historical price tracking.',
      architectureSummary:
        'Modular Go + Gin REST API on PostgreSQL separating active /bd/* routes from deprecated legacy endpoints, enforcing admin_sys RBAC, and syncing OpenAPI specs via Git hooks.',
      decisions: [
        {
          title: 'Immutable service & pricing snapshots',
          detail:
            'Combo creation persists service snapshots and pricing policy so future catalog edits never distort historical bookings.',
        },
        {
          title: 'Logical deletion (soft delete)',
          detail:
            'DELETE /bd/combos/:id deactivates promos without breaking referential integrity on past bookings.',
        },
        {
          title: 'Git-hook automated Swagger (.githooks/)',
          detail:
            'Versioned pre-commit and pre-push hooks regenerate docs/ via swaggo and block stale pushes.',
        },
      ],
      outcomes: [
        'Active production backend powering atrevida.fit with always-accurate OpenAPI docs.',
        'Clean migration off Google Sheets into normalized PostgreSQL tables.',
        'Explicit repository guardrails (AGENTS.md) keeping API contracts synchronized.',
      ],
      diagram: {
        caption: 'Production topology · Atrevida Fit',
        nodes: [
          {
            id: 'web',
            label: 'Web Client',
            sublabel: 'atrevida.fit',
            layer: 'client',
            summary: 'Live website consuming catalog, active combos, and branch booking availability.',
            decisions: ['Decoupled integration driven by auto-generated OpenAPI specs.'],
            tech: ['HTTPS', 'REST JSON'],
          },
          {
            id: 'api',
            label: 'Go + Gin API',
            sublabel: 'AtrevidaBack',
            layer: 'service',
            summary: 'Core business engine for bookings, branches, promos, and admin_sys RBAC.',
            decisions: [
              'Clear separation between /bd/* routes and legacy endpoints.',
              'RBAC middleware guarding administrative mutations.',
            ],
            tech: ['Go', 'Gin', 'RBAC admin_sys'],
          },
          {
            id: 'db',
            label: 'PostgreSQL',
            sublabel: 'Relational store',
            layer: 'data',
            summary: 'Normalized schema for bookings, payments, branches, and promo snapshots.',
            decisions: [
              'Pricing/service snapshots inside promotional combos.',
              'Soft delete for operational auditability.',
            ],
            tech: ['PostgreSQL', 'SQL', 'Snapshots'],
          },
          {
            id: 'hooks',
            label: 'Swagger + Git Hooks',
            sublabel: '.githooks + swaggo',
            layer: 'ops',
            summary: 'Commit and push hooks ensuring /swagger/index.html never drifts from code.',
            decisions: [
              'pre-commit regenerates and stages docs/.',
              'pre-push blocks out-of-sync API changes.',
            ],
            tech: ['Swaggo', 'OpenAPI', 'Git Hooks'],
          },
        ],
        edges: [
          { from: 'web', to: 'api', label: 'REST JSON' },
          { from: 'api', to: 'db', label: 'SQL / Transactions' },
          { from: 'hooks', to: 'api', label: 'Validates OpenAPI' },
        ],
      },
      apiEndpoints: [
        {
          method: 'GET',
          path: '/bd/reservas/calendario',
          auth: 'Public',
          summary: 'Returns consolidated booking schedule and availability by branch and date range.',
          queryOrBody: '?local_id=1&desde=2026-09-01&hasta=2026-09-07',
          responseStatus: 200,
          responseExample: `{
  "local_id": 1,
  "rango": { "desde": "2026-09-01", "hasta": "2026-09-07" },
  "reservas": [
    { "id": 142, "fecha": "2026-09-02", "hora": "10:30", "estado": "confirmada" }
  ]
}`,
          curlExample: 'curl -s "https://api.atrevida.fit/bd/reservas/calendario?local_id=1&desde=2026-09-01"',
          engineeringNote: 'Replaced slow Google Sheets reads with indexed PostgreSQL queries.',
        },
        {
          method: 'GET',
          path: '/bd/combos/:id',
          auth: 'Public',
          summary: 'Fetches an active promotional combo with enabled branches and service snapshots.',
          responseStatus: 200,
          responseExample: `{
  "id": 18,
  "nombre": "Pack Reductor 6 Sesiones",
  "activo": true,
  "precio_total": 680.0,
  "locales": [{ "id": 1, "nombre": "Sede Central" }],
  "servicios_snapshot": [
    { "servicio_id": 4, "nombre": "Cavitación", "sesiones": 6 }
  ]
}`,
          curlExample: 'curl -s "https://api.atrevida.fit/bd/combos/18"',
          engineeringNote: 'Snapshots protect historical pricing if base service prices change later.',
        },
        {
          method: 'POST',
          path: '/bd/combos',
          auth: 'admin_sys',
          summary: 'Creates a promotional combo with branch assignments and automatic total calculation.',
          queryOrBody: `{
  "nombre": "Promo Primavera",
  "politica_precio": "fijo",
  "locales_ids": [1, 2],
  "servicios": [{ "servicio_id": 4, "cantidad": 3 }]
}`,
          responseStatus: 201,
          responseExample: `{
  "id": 24,
  "nombre": "Promo Primavera",
  "activo": true,
  "total_calculado": 420.0
}`,
          curlExample: 'curl -X POST "https://api.atrevida.fit/bd/combos" -H "Authorization: Bearer <admin_sys_token>" -H "Content-Type: application/json" -d \'{"nombre":"Promo Primavera"}\'',
          engineeringNote: 'Guarded by admin_sys RBAC; line updates recalculate totals atomically.',
        },
        {
          method: 'DELETE',
          path: '/bd/combos/:id',
          auth: 'admin_sys',
          summary: 'Logically deactivates a promotion while preserving historical booking references.',
          responseStatus: 200,
          responseExample: `{
  "id": 24,
  "activo": false,
  "mensaje": "Promoción desactivada lógicamente"
}`,
          curlExample: 'curl -X DELETE "https://api.atrevida.fit/bd/combos/24" -H "Authorization: Bearer <admin_sys_token>"',
          engineeringNote: 'Soft delete preserves audit trail and historical reporting accuracy.',
        },
      ],
    },
    {
      slug: 'electocluster',
      order: '02',
      category: 'data-ml',
      title: 'ElectoCluster',
      badge: 'Data Science · UMSS',
      role: 'Data Science & ML Developer',
      period: '2025 – 2026',
      featured: true,
      summary:
        'Interactive Streamlit experimentation suite for demographically weighted voter segmentation on 1,706 records and 28 variables from the LAPOP Bolivia 2023 survey.',
      highlights: [
        'Reproducible benchmark across WKMedoids, W-Hierarchical Clustering, and W-DBSCAN.',
        'Configurable preprocessing (cleaning, imputation, IQR outliers, weight sensitivity).',
        'Automated validate_iteration5.py test suite and percentage-point semantic profiles.',
      ],
      tech: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit', 'Clustering'],
      github: 'https://github.com/PHansLM/electocluster',
      previews: [
        {
          label: 'Overview',
          src: '/previews/electocluster-home-light.jpg',
          caption: '5-stage experimentation workflow on LAPOP Bolivia 2023 (1,706 rows · 28 vars · 3 algorithms).',
        },
        {
          label: 'Pipeline',
          src: '/previews/electocluster-pipeline-light.png',
          caption: 'Interactive cleaning, missing-data imputation, feature engineering, and IQR outlier setup.',
        },
        {
          label: 'Distribution',
          src: '/previews/electocluster-distribucion-light.png',
          caption: 'Categorical cluster distribution vs total population with percentage-point deltas.',
        },
        {
          label: 'Means',
          src: '/previews/electocluster-medias-light.png',
          caption: 'Cluster descriptive statistics and mean-difference chart against total population.',
        },
      ],
      problem:
        'Standard clustering treats all survey variables equally and produces misleading global rankings when mixing partition methods with density/noise methods (DBSCAN) on real data with missing values.',
      architectureSummary:
        'Modular Python pipeline (preprocessing, weighting, clustering, reporting) exposed via a 5-step Streamlit UI with full parameter traceability and automated validation tests.',
      decisions: [
        {
          title: 'No misleading global ranking across incompatible metrics',
          detail:
            'W-DBSCAN retains its own evaluation space and noise ratio; coverage and noise are surfaced transparently.',
        },
        {
          title: 'Automated canonical test suite (validate_iteration5.py)',
          detail:
            'Supports --quick, --sample, --full, and --streamlit modes to verify contracts, weight sensitivity, and UI rendering.',
        },
        {
          title: 'Decision-ready semantic cluster profiles',
          detail:
            'Translates clusters into percentage-point deltas and mean deviations relative to the overall population.',
        },
      ],
      outcomes: [
        'UMSS 2026 capstone project with reproducible evidence across 1,706 real LAPOP records.',
        'Interactive Streamlit suite exporting consolidated experiment runs to results/suites/.',
        'Documented weight sensitivity experiments covering ARI, geometry, and noise metrics.',
      ],
      diagram: {
        caption: 'Experimentation pipeline · ElectoCluster',
        nodes: [
          {
            id: 'lapop',
            label: 'LAPOP Bolivia 2023',
            sublabel: '1,706 rows · 28 vars',
            layer: 'data',
            summary: 'AmericasBarometer survey processed from raw .dta without versioning licensed data.',
            decisions: ['Strict boundary between data/raw and data/processed.'],
            tech: ['LAPOP .dta', 'CSV'],
          },
          {
            id: 'prep',
            label: 'Preprocessing',
            sublabel: 'Cleaning + IQR',
            layer: 'service',
            summary: 'Range checks, missing-value imputation, composite indices, and IQR outlier flagging.',
            decisions: ['Outliers are flagged in reports rather than silently dropped.'],
            tech: ['Pandas', 'NumPy', 'IQR'],
          },
          {
            id: 'cluster',
            label: 'Weighted Engine',
            sublabel: '3 algorithms',
            layer: 'service',
            summary: 'Individual or canonical suite execution across WKMedoids, W-Hierarchical, and W-DBSCAN.',
            decisions: ['Fixed-parameter weight sensitivity analysis.'],
            tech: ['Scikit-learn', 'WKMedoids', 'W-DBSCAN'],
          },
          {
            id: 'ui',
            label: 'Streamlit + Tests',
            sublabel: '5 views + test suite',
            layer: 'client',
            summary: 'Interactive cluster profiler backed by validate_iteration5.py.',
            decisions: ['Automated module contract and canonical suite checks.'],
            tech: ['Streamlit', 'validate_iteration5.py'],
          },
        ],
        edges: [
          { from: 'lapop', to: 'prep', label: 'Ingestion' },
          { from: 'prep', to: 'cluster', label: 'Weighted matrix' },
          { from: 'cluster', to: 'ui', label: 'Profiles & metrics' },
        ],
      },
    },
    {
      slug: 'drawwwy',
      order: '03',
      category: 'go-prod',
      title: 'Drawwwy',
      badge: 'Live · Go',
      role: 'Backend Developer',
      period: 'Jun 2026 – Present',
      featured: true,
      summary:
        'Visual architecture & diagramming web platform backed by a Go REST API with concurrency handling, PostgreSQL persistence, and Google OAuth.',
      highlights: [
        'Concurrency control and relational board persistence in Go + PostgreSQL.',
        'Google OAuth 2.0 sign-in with decoupled Backend/Frontend repositories.',
        'Query and backend component tuning focused on low latency.',
      ],
      tech: ['Go', 'PostgreSQL', 'Concurrency', 'Google OAuth', 'React'],
      live: 'https://drawwwy.vercel.app/',
      githubBack: 'https://github.com/Oxtrum/Drawwwy-Back',
      githubFront: 'https://github.com/Oxtrum/Drawwwy-Front',
      previews: [
        {
          label: 'Live app',
          src: '/previews/drawwwy.png',
          caption: 'drawwwy.vercel.app — board workspace backed by the Go + PostgreSQL API.',
        },
      ],
      problem:
        'Deliver a responsive backend for an interactive diagram editor capable of safe concurrent saves and secure per-user persistence.',
      architectureSummary:
        'Decoupled setup pairing a React client on Vercel with a Go REST API backed by PostgreSQL and Google OAuth.',
      decisions: [
        {
          title: 'Independent repositories & deployments',
          detail: 'Drawwwy-Back (Go) and Drawwwy-Front (React) communicate via explicit JSON contracts.',
        },
        {
          title: 'Concurrency safety & query tuning in Go',
          detail: 'Safe concurrent board updates and tuned SQL queries for fast workspace loading.',
        },
      ],
      outcomes: [
        'Publicly deployed application at drawwwy.vercel.app.',
        'Open-source repositories separating Go backend logic from React UI.',
      ],
      diagram: {
        caption: 'Decoupled architecture · Drawwwy',
        nodes: [
          {
            id: 'front',
            label: 'Drawwwy Front',
            sublabel: 'React · Vercel',
            layer: 'client',
            summary: 'Interactive visual diagram canvas and workspace dashboard.',
            decisions: ['Independent CI/CD deployment on Vercel.'],
            tech: ['React', 'Vercel'],
          },
          {
            id: 'oauth',
            label: 'Google OAuth',
            sublabel: 'Identity 2.0',
            layer: 'ops',
            summary: 'Federated authentication avoiding local password storage.',
            decisions: ['Delegated identity security via OAuth 2.0.'],
            tech: ['OAuth 2.0'],
          },
          {
            id: 'goback',
            label: 'Drawwwy Back',
            sublabel: 'Go REST API',
            layer: 'service',
            summary: 'Go API managing sessions, concurrency control, and board persistence.',
            decisions: ['Concurrency-safe updates and low-latency endpoints.'],
            tech: ['Go', 'Concurrency', 'REST'],
          },
          {
            id: 'pg',
            label: 'PostgreSQL',
            sublabel: 'Boards & users',
            layer: 'data',
            summary: 'Relational storage for user accounts and diagram structures.',
            decisions: ['Tuned SQL queries for frequent board reads/writes.'],
            tech: ['PostgreSQL'],
          },
        ],
        edges: [
          { from: 'front', to: 'oauth', label: 'Sign-in' },
          { from: 'front', to: 'goback', label: 'REST JSON' },
          { from: 'goback', to: 'pg', label: 'SQL' },
        ],
      },
    },
    {
      slug: 'tucasa',
      order: '04',
      category: 'backend-platforms',
      title: 'TuCasa',
      badge: '8★ GitHub · Spring',
      role: 'Backend Developer',
      period: 'Aug – Dec 2025',
      featured: false,
      blueprintTag: 'SPRING BOOT // REAL ESTATE API',
      blueprintLines: [
        'POST /api/inmuebles  -> Sale & rental listings',
        'POST /api/avaluos    -> Appraisal workflow',
        'GET  /api/historico  -> Historical price series',
      ],
      summary:
        'Real-estate platform supporting property listings, appraisal requests, and historical price intelligence built on Spring Boot and PostgreSQL.',
      highlights: [
        'Relational PostgreSQL schema for property listings and historical pricing.',
        'Standardized Spring Boot REST components for maintainability and scale.',
        'Highlighted team repository with 8 GitHub stars.',
      ],
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API'],
      github: 'https://github.com/Frosmin/TuCasa',
      problem:
        'Centralize property sale and rental listings while adding structured appraisal workflows and objective historical pricing.',
      architectureSummary:
        'Java/Spring Boot REST backend backed by PostgreSQL and consumed by a Next.js/TypeScript client.',
      decisions: [
        {
          title: 'Decoupled historical pricing records',
          detail: 'Preserves market trend series even as active listings change or close.',
        },
        {
          title: 'Standardized Spring Boot layers',
          detail: 'Enabled smooth parallel collaboration across backend and frontend teammates.',
        },
      ],
      outcomes: [
        '8 GitHub stars and clean layered architecture.',
        'End-to-end backend support for listings, appraisals, and price history.',
      ],
    },
    {
      slug: 'pyground',
      order: '05',
      category: 'backend-platforms',
      title: 'Pyground',
      badge: 'Backend · Spring',
      role: 'Backend Developer',
      period: '2025',
      featured: false,
      blueprintTag: 'SPRING BOOT // EDTECH API',
      blueprintLines: [
        'GET  /api/gestiones  -> Term-scoped courses',
        'POST /api/materiales -> Programming resources',
        'POST /api/comentarios-> Student-teacher threads',
      ],
      summary:
        'Programming education platform managing courses, learning materials, discussions, and progress scoped by academic term.',
      highlights: [
        'Term-scoped relational modeling in PostgreSQL.',
        'Modular Spring Boot REST services for resources and discussions.',
        'Integrated with a TypeScript web frontend.',
      ],
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API'],
      github: 'https://github.com/Byskull2000/Pyground',
      problem:
        'Organize programming course resources and technical feedback across semesters without losing historical records.',
      architectureSummary:
        'Java/Spring Boot REST services backed by PostgreSQL and paired with a TypeScript web client.',
      decisions: [
        {
          title: 'Academic-term relational scoping',
          detail: 'Allows course templates to repeat while keeping each term’s history intact.',
        },
      ],
      outcomes: [
        'Stable backend for classroom material management and discussions.',
      ],
    },
    {
      slug: 'fest-finder',
      order: '06',
      category: 'backend-platforms',
      title: 'Fest Finder',
      badge: 'Backend · Django',
      role: 'Backend Developer',
      period: 'Aug – Dec 2024',
      featured: false,
      blueprintTag: 'DJANGO // GEOLOCATION API',
      blueprintLines: [
        'GET  /api/eventos/cerca -> Nearby geolocation query',
        'POST /api/verificacion  -> Venue verification',
        'POST /api/resenas       -> Role-guarded reviews',
      ],
      summary:
        'Django and PostgreSQL backend for a mobile event discovery app featuring real-time geolocation, role-based auth, and venue verification.',
      highlights: [
        'Role-based authentication and venue/user verification workflows.',
        'Real-time geolocated event and venue queries.',
        'Review and rating endpoints powering a mobile client.',
      ],
      tech: ['Python', 'Django', 'PostgreSQL', 'Geolocation'],
      github: 'https://github.com/FestFinderTeam/FestFinder',
      problem:
        'Supply a mobile app with verified, geolocated nightlife events and moderated user reviews.',
      architectureSummary:
        'Python/Django REST API backed by PostgreSQL serving a mobile frontend.',
      decisions: [
        {
          title: 'API-layer role separation',
          detail: 'Cleanly isolates attendee, verified venue owner, and moderator permissions.',
        },
      ],
      outcomes: [
        'Complete REST backend for geolocation, events, verification, and reviews.',
      ],
    },
  ],
};

export function getProjectHref(locale: Locale, slug: string): string {
  return locale === 'es' ? `/proyectos/${slug}` : `/en/projects/${slug}`;
}

export function getHomeHref(locale: Locale): string {
  return locale === 'es' ? '/' : '/en/';
}

export function getCvPath(locale: Locale): string {
  return locale === 'es' ? PROFILE.cvPath : PROFILE.cvPathEn;
}
