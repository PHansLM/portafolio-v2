export type Locale = 'es' | 'en';

export interface PreviewAsset {
  label: string;
  src: string | { dark: string; light: string };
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
  role: string;
  company: string;
  location: string;
  summary: string;
  stack: string[];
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
  items: { name: string; focus?: 'core' | 'secondary' }[];
}

export interface SiteCopy {
  metaTitle: string;
  metaDescription: string;
  nav: {
    projects: string;
    experience: string;
    stack: string;
    contact: string;
  };
  hero: {
    status: string;
    eyebrow: string;
    titleFirst: string;
    titleAccent: string;
    role: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    metricsLabel: string;
    metrics: { value: string; label: string; detail: string }[];
    systemPanelTitle: string;
    systemPanelBadge: string;
    systemLines: { key: string; value: string }[];
  };
  projectsSection: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    featuredCta: string;
    archiveTitle: string;
    screensLabel: string;
    demoLabel: string;
    codeLabel: string;
    backLabel: string;
    frontLabel: string;
  };
  caseStudyPage: {
    backToHome: string;
    problemTitle: string;
    architectureTitle: string;
    diagramTitle: string;
    diagramHint: string;
    apiTitle: string;
    apiHint: string;
    decisionsTitle: string;
    outcomesTitle: string;
    nextProject: string;
  };
  experienceSection: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    bio1: string;
    bio2: string;
    timelineHeading: string;
    educationHeading: string;
    certificationsHeading: string;
    educationItems: { title: string; institution: string; period: string }[];
    verifyLabel: string;
  };
  stackSection: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    coreBadge: string;
  };
  contactSection: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    emailCta: string;
    cvCta: string;
    locationLabel: string;
  };
  footer: {
    note: string;
    backToTop: string;
  };
}

export const PROFILE = {
  fullName: 'Pablo Hans Limachi Martinez',
  shortName: 'Pablo Limachi',
  email: 'limachi.martinez.pablo.hans@gmail.com',
  github: 'https://github.com/PHansLM',
  linkedin: 'https://www.linkedin.com/in/phans-limachi/',
  efsetUrl: 'https://cert.efset.org/24R8dq',
  cvPath: '/CV_Pablo Limachi.pdf',
};

export const SITE_COPY: Record<Locale, SiteCopy> = {
  es: {
    metaTitle: 'Pablo Limachi · Backend & Data Engineering',
    metaDescription:
      'Portafolio de ingeniería de Pablo Limachi — APIs REST en Go, FastAPI y Spring Boot, arquitectura en PostgreSQL y ciencia de datos aplicada.',
    nav: {
      projects: 'Casos de estudio',
      experience: 'Experiencia',
      stack: 'Stack',
      contact: 'Contacto',
    },
    hero: {
      status: 'Disponible para roles Backend & Data · Remoto',
      eyebrow: 'Egresado de Ingeniería Informática (UMSS) · Cochabamba, Bolivia',
      titleFirst: 'Pablo',
      titleAccent: 'Limachi.',
      role: 'Ingeniería backend y ciencia de datos aplicada.',
      description:
        'Diseño APIs REST mantenibles en Go, FastAPI y Spring Boot, modelos relacionales en PostgreSQL y pipelines reproducibles de análisis y clustering en Python.',
      primaryCta: 'Explorar casos de estudio',
      secondaryCta: 'Descargar CV',
      metricsLabel: 'Señales verificables',
      metrics: [
        {
          value: 'Go · Python · Java',
          label: 'Stack backend & datos',
          detail: 'Gin, FastAPI, Spring Boot, PostgreSQL',
        },
        {
          value: 'ENDE · Producción',
          label: 'Experiencia real',
          detail: 'ERP PXP, APIs activas y procesos por lotes',
        },
        {
          value: 'Google · EF SET C1',
          label: 'Certificaciones',
          detail: 'Data Analytics (2026) · Inglés 64/100',
        },
      ],
      systemPanelTitle: 'perfil.arquitectura',
      systemPanelBadge: 'ONLINE',
      systemLines: [
        { key: 'foco_principal', value: 'APIs REST · PostgreSQL · Procesamiento de datos' },
        { key: 'en_produccion', value: 'atrevida.fit (Go/Gin) · drawwwy.vercel.app (Go)' },
        { key: 'data_science', value: 'ElectoCluster (LAPOP 2023 · 1.706 reg · 3 alg.)' },
        { key: 'experiencia', value: 'ENDE Transmisión · Freelance (6m) · Neustart' },
        { key: 'disponibilidad', value: 'Remoto / Híbrido · Español (Nativo) · Inglés (C1)' },
      ],
    },
    projectsSection: {
      kicker: 'Casos de estudio',
      titleStart: 'Ingeniería aplicada en',
      titleAccent: 'sistemas reales.',
      description:
        'Cada proyecto incluye contexto de negocio, decisiones técnicas y arquitectura verificable. Los 3 proyectos principales cuentan con capturas reales y página dedicada.',
      featuredCta: 'Abrir caso de estudio',
      archiveTitle: 'Otros sistemas backend',
      screensLabel: 'capturas',
      demoLabel: 'Demo',
      codeLabel: 'Código',
      backLabel: 'Backend',
      frontLabel: 'Frontend',
    },
    caseStudyPage: {
      backToHome: 'Volver al portafolio',
      problemTitle: 'Contexto y problema',
      architectureTitle: 'Arquitectura general',
      diagramTitle: 'Diagrama de arquitectura interactivo',
      diagramHint: 'Haz clic en cualquier nodo para inspeccionar su rol, decisiones técnicas y stack.',
      apiTitle: 'Inspector de endpoints OpenAPI',
      apiHint: 'Contratos reales de AtrevidaBack (Go + Gin + PostgreSQL) con ejemplos de respuesta y comando curl.',
      decisionsTitle: 'Decisiones técnicas clave y trade-offs',
      outcomesTitle: 'Resultados y evidencia',
      nextProject: 'Siguiente caso de estudio',
    },
    experienceSection: {
      kicker: 'Trayectoria y credenciales',
      titleStart: 'Del análisis de datos al',
      titleAccent: 'código en producción.',
      bio1: 'Soy egresado de Ingeniería Informática por la Universidad Mayor de San Simón (UMSS) y Técnico en Programación de Aplicaciones (UCB). Trabajo en el cruce entre desarrollo backend, modelado relacional y procesamiento de datos en sistemas empresariales.',
      bio2: 'Combino la construcción de APIs resilientes en Go, FastAPI y Spring Boot con formación certificada en Google Data Analytics y proyectos reproducibles de clustering en Python.',
      timelineHeading: 'Experiencia laboral',
      educationHeading: 'Formación académica',
      certificationsHeading: 'Certificaciones verificables',
      educationItems: [
        {
          title: 'Ingeniería Informática (Egresado)',
          institution: 'Universidad Mayor de San Simón (UMSS) · Cochabamba',
          period: '2022 – 2026',
        },
        {
          title: 'Técnico en Programación de Aplicaciones',
          institution: 'Universidad Católica Boliviana San Pablo (UCB) · Cochabamba',
          period: '2019',
        },
      ],
      verifyLabel: 'Verificar credencial',
    },
    stackSection: {
      kicker: 'Stack técnico',
      titleStart: 'Herramientas organizadas por',
      titleAccent: 'especialidad.',
      description:
        'En lugar de una lista plana de logos, agrupo las tecnologías según dónde las aplico: producción backend, modelado relacional, analítica/ML e infraestructura.',
      coreBadge: 'Uso principal',
    },
    contactSection: {
      kicker: 'Contacto',
      titleStart: '¿Construimos algo',
      titleAccent: 'sólido juntos?',
      description:
        'Disponible para roles de desarrollo backend (Go, Python/FastAPI, Java/Spring Boot) y proyectos de análisis o ciencia de datos en equipos remotos o híbridos.',
      emailCta: 'Escribir por email',
      cvCta: 'Descargar CV (1 pág.)',
      locationLabel: 'Cochabamba, Bolivia · Trabajo remoto (UTC-4)',
    },
    footer: {
      note: 'Diseñado y construido con Astro, TypeScript y React.',
      backToTop: 'Arriba',
    },
  },
  en: {
    metaTitle: 'Pablo Limachi · Backend & Data Engineering',
    metaDescription:
      'Engineering portfolio of Pablo Limachi — REST APIs in Go, FastAPI & Spring Boot, PostgreSQL data modeling, and applied data science.',
    nav: {
      projects: 'Case Studies',
      experience: 'Experience',
      stack: 'Stack',
      contact: 'Contact',
    },
    hero: {
      status: 'Open to Backend & Data roles · Remote',
      eyebrow: 'Computer Engineering Graduate (UMSS) · Cochabamba, Bolivia',
      titleFirst: 'Pablo',
      titleAccent: 'Limachi.',
      role: 'Backend engineering & applied data science.',
      description:
        'I design maintainable REST APIs in Go, FastAPI, and Spring Boot, relational architectures in PostgreSQL, and reproducible analytics and clustering pipelines in Python.',
      primaryCta: 'Explore case studies',
      secondaryCta: 'Download résumé',
      metricsLabel: 'Verifiable signal',
      metrics: [
        {
          value: 'Go · Python · Java',
          label: 'Backend & data stack',
          detail: 'Gin, FastAPI, Spring Boot, PostgreSQL',
        },
        {
          value: 'ENDE · Production',
          label: 'Real-world delivery',
          detail: 'PXP ERP, live APIs & batch data pipelines',
        },
        {
          value: 'Google · EF SET C1',
          label: 'Certifications',
          detail: 'Data Analytics (2026) · English 64/100',
        },
      ],
      systemPanelTitle: 'profile.architecture',
      systemPanelBadge: 'ONLINE',
      systemLines: [
        { key: 'core_focus', value: 'REST APIs · PostgreSQL · Data processing' },
        { key: 'production', value: 'atrevida.fit (Go/Gin) · drawwwy.vercel.app (Go)' },
        { key: 'data_science', value: 'ElectoCluster (LAPOP 2023 · 1,706 rows · 3 alg.)' },
        { key: 'experience', value: 'ENDE Transmisión · Freelance (6m) · Neustart' },
        { key: 'availability', value: 'Remote / Hybrid · Spanish (Native) · English (C1)' },
      ],
    },
    projectsSection: {
      kicker: 'Case studies',
      titleStart: 'Applied engineering across',
      titleAccent: 'real systems.',
      description:
        'Each case study covers business context, technical trade-offs, and verifiable architecture. Flagship projects include live previews and dedicated deep-dive pages.',
      featuredCta: 'Read case study',
      archiveTitle: 'Additional backend systems',
      screensLabel: 'screens',
      demoLabel: 'Live',
      codeLabel: 'Code',
      backLabel: 'Backend',
      frontLabel: 'Frontend',
    },
    caseStudyPage: {
      backToHome: 'Back to portfolio',
      problemTitle: 'Context & problem',
      architectureTitle: 'System architecture',
      diagramTitle: 'Interactive architecture diagram',
      diagramHint: 'Click any node to inspect its responsibilities, technical decisions, and stack.',
      apiTitle: 'OpenAPI endpoint inspector',
      apiHint: 'Real contracts from AtrevidaBack (Go + Gin + PostgreSQL) with sample responses and copyable curl commands.',
      decisionsTitle: 'Key technical decisions & trade-offs',
      outcomesTitle: 'Outcomes & evidence',
      nextProject: 'Next case study',
    },
    experienceSection: {
      kicker: 'Background & credentials',
      titleStart: 'From data analysis to',
      titleAccent: 'production code.',
      bio1: 'I am a Computer Engineering graduate from Universidad Mayor de San Simón (UMSS) and an Application Programming Technician (UCB), working at the intersection of backend engineering, relational modeling, and enterprise data processing.',
      bio2: 'I pair resilient Go, FastAPI, and Spring Boot APIs with the Google Data Analytics Professional Certificate and reproducible Python clustering projects.',
      timelineHeading: 'Work experience',
      educationHeading: 'Education',
      certificationsHeading: 'Verifiable certifications',
      educationItems: [
        {
          title: 'Computer Engineering (Graduate)',
          institution: 'Universidad Mayor de San Simón (UMSS) · Cochabamba',
          period: '2022 – 2026',
        },
        {
          title: 'Application Programming Technician',
          institution: 'Universidad Católica Boliviana San Pablo (UCB) · Cochabamba',
          period: '2019',
        },
      ],
      verifyLabel: 'Verify credential',
    },
    stackSection: {
      kicker: 'Tech stack',
      titleStart: 'Tools organized by',
      titleAccent: 'engineering domain.',
      description:
        'Instead of a flat wall of icons, tools are grouped by where they deliver value: backend APIs, relational data, analytics/ML, and infrastructure.',
      coreBadge: 'Core',
    },
    contactSection: {
      kicker: 'Contact',
      titleStart: 'Let’s build something',
      titleAccent: 'reliable together.',
      description:
        'Open to backend engineering roles (Go, Python/FastAPI, Java/Spring Boot) and applied data science or analytics projects, remote or hybrid.',
      emailCta: 'Send an email',
      cvCta: 'Download résumé (1 page)',
      locationLabel: 'Cochabamba, Bolivia · Remote-friendly (UTC-4)',
    },
    footer: {
      note: 'Designed and built with Astro, TypeScript, and React.',
      backToTop: 'Top',
    },
  },
};

export const EXPERIENCE: Record<Locale, ExperienceItem[]> = {
  es: [
    {
      period: 'Jun 2026 – Ago 2026',
      role: 'Ayudante de Desarrollo de Software (Pasantía)',
      company: 'ENDE Transmisión',
      location: 'Cochabamba, Bolivia',
      summary:
        'Desarrollo y mantenimiento de sistemas complementarios con FastAPI, Go, React y Expo; análisis de lógica de negocio sobre un ERP empresarial (PXP), gestión en PostgreSQL y optimización de procesos de carga y procesamiento de datos.',
      stack: ['FastAPI', 'Go', 'PostgreSQL', 'ERP PXP', 'React', 'Expo'],
    },
    {
      period: 'Jul 2025 – Dic 2025',
      role: 'Junior Backend Developer',
      company: 'Freelance',
      location: 'Remoto · Cochabamba',
      summary:
        'Desarrollo y adaptación de servicios backend en Spring Boot y Express, administración de PostgreSQL y MySQL, y diseño/optimización de flujos de carga y procesamiento de datos por lotes.',
      stack: ['Spring Boot', 'Express', 'PostgreSQL', 'MySQL', 'Batch Processing'],
    },
    {
      period: 'Mar 2022 – Jun 2022',
      role: 'Desarrollador de Software Junior (Pasantía)',
      company: 'Neustart',
      location: 'Cochabamba, Bolivia',
      summary:
        'Análisis de requerimientos, modelado relacional de bases de datos y desarrollo de consultas SQL y procedimientos almacenados.',
      stack: ['SQL', 'Modelado Relacional', 'Stored Procedures'],
    },
  ],
  en: [
    {
      period: 'Jun 2026 – Aug 2026',
      role: 'Software Development Intern',
      company: 'ENDE Transmisión',
      location: 'Cochabamba, Bolivia',
      summary:
        'Built and maintained complementary systems using FastAPI, Go, React, and Expo; supported business logic on an enterprise ERP (PXP), maintained PostgreSQL databases, and optimized data loading and processing pipelines.',
      stack: ['FastAPI', 'Go', 'PostgreSQL', 'PXP ERP', 'React', 'Expo'],
    },
    {
      period: 'Jul 2025 – Dec 2025',
      role: 'Junior Backend Developer',
      company: 'Freelance',
      location: 'Remote · Cochabamba',
      summary:
        'Built and adapted backend services in Spring Boot and Express, maintained PostgreSQL and MySQL schemas, and optimized batch data loading and processing workflows.',
      stack: ['Spring Boot', 'Express', 'PostgreSQL', 'MySQL', 'Batch Processing'],
    },
    {
      period: 'Mar 2022 – Jun 2022',
      role: 'Junior Software Developer (Intern)',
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
      detail: 'SQL, Python, limpieza y análisis de datos, visualización y casos de estudio aplicados.',
    },
    {
      date: 'Sept 2026',
      title: 'EF SET English Certificate — C1 (64/100)',
      issuer: 'EF Standard English Test · Competencia laboral B1–B2',
      detail: 'Certificado internacional verificable de comprensión lectora y auditiva en inglés.',
      url: 'https://cert.efset.org/24R8dq',
    },
  ],
  en: [
    {
      date: 'Oct 2026',
      title: 'Google Data Analytics Professional Certificate',
      issuer: 'Google · Coursera',
      detail: 'SQL, Python, data cleaning, analysis, visualization, and applied capstone case studies.',
    },
    {
      date: 'Sep 2026',
      title: 'EF SET English Certificate — C1 (64/100)',
      issuer: 'EF Standard English Test · Working proficiency B1–B2',
      detail: 'Verifiable international English assessment for technical reading and listening.',
      url: 'https://cert.efset.org/24R8dq',
    },
  ],
};

export const STACK_CATEGORIES: Record<Locale, StackCategory[]> = {
  es: [
    {
      title: 'Backend & APIs',
      subtitle: 'Servicios REST, concurrencia, contratos OpenAPI y reglas de negocio',
      items: [
        { name: 'Go (Gin)', focus: 'core' },
        { name: 'Python (FastAPI)', focus: 'core' },
        { name: 'Java (Spring Boot)', focus: 'core' },
        { name: 'Django', focus: 'secondary' },
        { name: 'Express / Node.js', focus: 'secondary' },
        { name: 'Laravel / PHP', focus: 'secondary' },
      ],
    },
    {
      title: 'Bases de Datos',
      subtitle: 'Modelado relacional, integridad histórica, consultas y batch processing',
      items: [
        { name: 'PostgreSQL', focus: 'core' },
        { name: 'SQL / Procedimientos', focus: 'core' },
        { name: 'MySQL', focus: 'secondary' },
        { name: 'SQL Server', focus: 'secondary' },
        { name: 'MongoDB', focus: 'secondary' },
      ],
    },
    {
      title: 'Data Science & BI',
      subtitle: 'Clustering ponderado, limpieza de datos, visualización y reproducibilidad',
      items: [
        { name: 'Pandas & NumPy', focus: 'core' },
        { name: 'Scikit-learn', focus: 'core' },
        { name: 'Streamlit', focus: 'core' },
        { name: 'Power BI', focus: 'secondary' },
        { name: 'Tableau', focus: 'secondary' },
      ],
    },
    {
      title: 'Frontend, Infra & Calidad',
      subtitle: 'Documentación viva, flujos versionados y clientes web modernos',
      items: [
        { name: 'Git & Git Hooks', focus: 'core' },
        { name: 'OpenAPI / Swagger', focus: 'core' },
        { name: 'Docker & Linux', focus: 'core' },
        { name: 'TypeScript & React', focus: 'secondary' },
        { name: 'Expo / Postman', focus: 'secondary' },
      ],
    },
  ],
  en: [
    {
      title: 'Backend & APIs',
      subtitle: 'REST services, concurrency, OpenAPI contracts & business rules',
      items: [
        { name: 'Go (Gin)', focus: 'core' },
        { name: 'Python (FastAPI)', focus: 'core' },
        { name: 'Java (Spring Boot)', focus: 'core' },
        { name: 'Django', focus: 'secondary' },
        { name: 'Express / Node.js', focus: 'secondary' },
        { name: 'Laravel / PHP', focus: 'secondary' },
      ],
    },
    {
      title: 'Databases',
      subtitle: 'Relational modeling, historical integrity, SQL queries & batch jobs',
      items: [
        { name: 'PostgreSQL', focus: 'core' },
        { name: 'SQL / Stored Procs', focus: 'core' },
        { name: 'MySQL', focus: 'secondary' },
        { name: 'SQL Server', focus: 'secondary' },
        { name: 'MongoDB', focus: 'secondary' },
      ],
    },
    {
      title: 'Data Science & BI',
      subtitle: 'Weighted clustering, data cleaning, visualization & reproducibility',
      items: [
        { name: 'Pandas & NumPy', focus: 'core' },
        { name: 'Scikit-learn', focus: 'core' },
        { name: 'Streamlit', focus: 'core' },
        { name: 'Power BI', focus: 'secondary' },
        { name: 'Tableau', focus: 'secondary' },
      ],
    },
    {
      title: 'Frontend, Infra & Quality',
      subtitle: 'Living API docs, versioned workflows & modern web clients',
      items: [
        { name: 'Git & Git Hooks', focus: 'core' },
        { name: 'OpenAPI / Swagger', focus: 'core' },
        { name: 'Docker & Linux', focus: 'core' },
        { name: 'TypeScript & React', focus: 'secondary' },
        { name: 'Expo / Postman', focus: 'secondary' },
      ],
    },
  ],
};

export const PROJECTS: Record<Locale, ProjectCaseStudy[]> = {
  es: [
    {
      slug: 'atrevida-fit',
      order: '01',
      title: 'Atrevida Fit',
      badge: 'Producción',
      role: 'Backend Developer',
      period: 'Abr 2026 – Actualidad',
      featured: true,
      summary:
        'API REST en producción (Go + Gin + PostgreSQL) que reemplazó la operación en Google Sheets para gestionar reservas multi-local, tratamientos, promociones con snapshots y datos históricos.',
      highlights: [
        'Migración operativa de Google Sheets a PostgreSQL con snapshots de precios y servicios en combos.',
        'Control de acceso por rol (admin_sys), borrado lógico y hooks Git que regeneran Swagger en cada commit.',
      ],
      tech: ['Go', 'Gin', 'PostgreSQL', 'Swagger (swaggo)', 'Git Hooks'],
      live: 'https://www.atrevida.fit/',
      github: 'https://github.com/Oxtrum/AtrevidaBack',
      previews: [
        {
          label: 'Sitio en producción',
          src: '/previews/atrevida-fit.png',
          caption: 'atrevida.fit — sitio en producción respaldado por la API REST en Go + PostgreSQL.',
        },
      ],
      problem:
        'La operación de citas, catálogo y promociones dependía de Google Sheets, generando riesgo de inconsistencias entre múltiples locales y dificultando el seguimiento histórico de precios cuando un combo o tratamiento cambiaba.',
      architectureSummary:
        'Se diseñó una API REST modular en Go con Gin sobre PostgreSQL, separando rutas operativas bajo /bd/* de endpoints legacy deprecados, protegiendo escritura administrativa mediante RBAC (admin_sys) y automatizando los contratos OpenAPI en el propio flujo de Git.',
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
            'Hooks versionados pre-commit y pre-push regeneran automáticamente docs/ con swaggo y bloquean pushes desactualizados, garantizando que la documentación nunca mienta.',
        },
      ],
      outcomes: [
        'API en producción respaldando atrevida.fit con contratos OpenAPI siempre al día.',
        'Transición limpia desde endpoints legacy de Google Sheets hacia almacenamiento relacional en PostgreSQL.',
        'Reglas explícitas en el repositorio (AGENTS.md y copilot-instructions.md) para mantener disciplina de documentación.',
      ],
      diagram: {
        caption: 'Topología simplificada del backend de Atrevida Fit',
        nodes: [
          {
            id: 'web',
            label: 'Cliente Web',
            sublabel: 'atrevida.fit',
            layer: 'client',
            summary: 'Sitio en producción que consume el catálogo público, combos vigentes y calendario de reservas.',
            decisions: ['Consumo desacoplado contra contratos OpenAPI generados automáticamente.'],
            tech: ['HTTPS', 'REST JSON'],
          },
          {
            id: 'api',
            label: 'API Go + Gin',
            sublabel: 'AtrevidaBack',
            layer: 'service',
            summary: 'Núcleo de reglas de negocio: reservas, servicios, locales, promociones y validación de rol admin_sys.',
            decisions: [
              'Separación explícita entre endpoints activos (/bd/*) y legacy deprecados.',
              'Middleware RBAC para operaciones de creación/edición de combos.',
            ],
            tech: ['Go', 'Gin', 'RBAC admin_sys'],
          },
          {
            id: 'db',
            label: 'PostgreSQL',
            sublabel: 'Persistencia relacional',
            layer: 'data',
            summary: 'Esquema normalizado para locales, servicios, reservas, pagos, combos y snapshots históricos.',
            decisions: [
              'Snapshots de líneas y totales en promociones.',
              'Soft delete para preservar historial operativo.',
            ],
            tech: ['PostgreSQL', 'SQL', 'Snapshots'],
          },
          {
            id: 'hooks',
            label: 'Swagger + Git Hooks',
            sublabel: '.githooks + swaggo',
            layer: 'ops',
            summary: 'Automatización local y en push que regenera /swagger/index.html ante cualquier cambio de contrato.',
            decisions: [
              'pre-commit regenera docs/ y lo incluye en el commit.',
              'pre-push bloquea envíos con documentación desincronizada.',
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
          engineeringNote: 'Protegido por rol admin_sys; los endpoints PUT /bd/combos/:id/servicios recalculan totales de forma atómica.',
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
      title: 'ElectoCluster',
      badge: 'Data Science',
      role: 'Data Science & ML Developer',
      period: '2025 – 2026',
      featured: true,
      summary:
        'Entorno de experimentación en Streamlit para segmentación electoral con ponderación demográfica sobre 1.706 registros y 28 variables del dataset LAPOP Bolivia 2023.',
      highlights: [
        'Comparativa reproducible de 3 algoritmos ponderados: WKMedoids, W-Hierarchical y W-DBSCAN.',
        'Pipeline configurable (limpieza, IQR, sensibilidad de pesos) y batería automatizada de validación.',
      ],
      tech: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit', 'Clustering Ponderado'],
      github: 'https://github.com/PHansLM/electocluster',
      previews: [
        {
          label: 'Inicio',
          src: { dark: '/previews/electocluster-home-dark.jpg', light: '/previews/electocluster-home-light.jpg' },
          caption: 'Flujo de 5 etapas sobre LAPOP Bolivia 2023 (1.706 registros · 28 variables · 3 algoritmos).',
        },
        {
          label: 'Pipeline',
          src: { dark: '/previews/electocluster-pipeline-dark.png', light: '/previews/electocluster-pipeline-light.png' },
          caption: 'Configuración interactiva de limpieza, imputación, feature engineering y detección de outliers (IQR).',
        },
        {
          label: 'Distribución',
          src: { dark: '/previews/electocluster-distribucion-dark.png', light: '/previews/electocluster-distribucion-light.png' },
          caption: 'Comparativa categórica por cluster frente a la población total con diferencia en puntos porcentuales.',
        },
        {
          label: 'Medias',
          src: { dark: '/previews/electocluster-medias-dark.png', light: '/previews/electocluster-medias-light.png' },
          caption: 'Estadísticas descriptivas por cluster y gráfico de diferencia de medias frente al total analizado.',
        },
      ],
      problem:
        'Los algoritmos de clustering estándar tratan todas las variables por igual y suelen producir rankings engañosos al comparar métodos basados en partición frente a métodos basados en densidad con ruido (como DBSCAN) sobre encuestas reales con valores faltantes.',
      architectureSummary:
        'Se construyó una arquitectura modular en Python (preprocesamiento, ponderación, algoritmos y reportería) expuesta en una aplicación Streamlit de 5 pasos con trazabilidad completa de parámetros y suite automatizada de pruebas.',
      decisions: [
        {
          title: 'No forzar un ranking global entre métricas incompatibles',
          detail:
            'W-DBSCAN conserva su propia población evaluada y porcentaje de ruido; la interfaz expone cobertura y ruido de forma transparente en lugar de comparar siluetas sobre universos distintos.',
        },
        {
          title: 'Batería canónica reproducible (validate_iteration5.py)',
          detail:
            'Se automatizaron modos --quick, --sample, --full y --streamlit para validar contratos de módulos, sensibilidad de pesos y hashes de resultados.',
        },
        {
          title: 'Interpretación semántica orientada a analistas',
          detail:
            'Cada cluster se traduce en diferencias en puntos porcentuales y desviación de medias respecto al total poblacional para facilitar lectura no técnica.',
        },
      ],
      outcomes: [
        'Trabajo de Grado UMSS 2026 con evidencia metodológica reproducible sobre 1.706 registros reales de LAPOP.',
        'Aplicación interactiva completa en modo oscuro y claro con exportación de resultados consolidados en results/suites/.',
        'Pruebas de sensibilidad de pesos documentadas con métricas ARI, geometrías y cobertura/ruido.',
      ],
      diagram: {
        caption: 'Pipeline de datos y experimentación de ElectoCluster',
        nodes: [
          {
            id: 'lapop',
            label: 'Dataset LAPOP 2023',
            sublabel: '1.706 reg · 28 vars',
            layer: 'data',
            summary: 'Encuesta del Barómetro de las Américas Bolivia 2023 en formato .dta excluido de Git por licencia.',
            decisions: ['Separación estricta entre datos crudos (data/raw) y normalizados (data/processed).'],
            tech: ['LAPOP .dta', 'CSV'],
          },
          {
            id: 'prep',
            label: 'Preprocesamiento',
            sublabel: 'Limpieza + IQR',
            layer: 'service',
            summary: 'Validación de rangos, imputación de faltantes, ingeniería de variables derivadas y señalización de outliers IQR.',
            decisions: ['Los outliers se reportan sin eliminarse silenciosamente para preservar transparencia.'],
            tech: ['Pandas', 'NumPy', 'IQR'],
          },
          {
            id: 'cluster',
            label: 'Motor Ponderado',
            sublabel: '3 algoritmos',
            layer: 'service',
            summary: 'Ejecución individual o batería canónica con WKMedoids, W-Hierarchical Clustering y W-DBSCAN.',
            decisions: ['Sensibilidad de pesos fijando parámetros y conservando métricas propias para W-DBSCAN.'],
            tech: ['Scikit-learn', 'WKMedoids', 'W-DBSCAN'],
          },
          {
            id: 'ui',
            label: 'Streamlit + Tests',
            sublabel: '5 páginas + CI local',
            layer: 'client',
            summary: 'Interfaz interactiva (dark/light) para explorar perfiles semánticos y script validate_iteration5.py.',
            decisions: ['Validación automatizada de contratos y carga de páginas Streamlit.'],
            tech: ['Streamlit', 'validate_iteration5.py'],
          },
        ],
        edges: [
          { from: 'lapop', to: 'prep', label: 'Ingesta' },
          { from: 'prep', to: 'cluster', label: 'Matriz ponderada' },
          { from: 'cluster', to: 'ui', label: 'Suites y perfiles' },
        ],
      },
    },
    {
      slug: 'drawwwy',
      order: '03',
      title: 'Drawwwy',
      badge: 'Backend · Go',
      role: 'Backend Developer',
      period: 'Jun 2026 – Actualidad',
      featured: true,
      summary:
        'Plataforma web para modelar arquitecturas y diagramas, impulsada por una API REST en Go con manejo de concurrencia, persistencia de tableros en PostgreSQL y Google OAuth.',
      highlights: [
        'Manejo de concurrencia y persistencia relacional de tableros en Go + PostgreSQL.',
        'Optimización de consultas y componentes backend orientados a rendimiento con Google OAuth.',
      ],
      tech: ['Go', 'PostgreSQL', 'Concurrencia', 'Google OAuth', 'React'],
      live: 'https://drawwwy.vercel.app/',
      githubBack: 'https://github.com/Oxtrum/Drawwwy-Back',
      githubFront: 'https://github.com/Oxtrum/Drawwwy-Front',
      previews: [
        {
          label: 'App en vivo',
          src: '/previews/drawwwy.png',
          caption: 'drawwwy.vercel.app — panel de tableros conectado a la API en Go + PostgreSQL.',
        },
      ],
      problem:
        'Proveer un backend de baja latencia para un editor visual de diagramas que permita persistir tableros por usuario de forma segura y soportar operaciones concurrentes sin corromper estado.',
      architectureSummary:
        'Arquitectura desacoplada entre cliente React desplegado en Vercel y servidor REST en Go respaldado por PostgreSQL y autenticación OAuth 2.0 con Google.',
      decisions: [
        {
          title: 'Separación estricta de repositorios y contratos',
          detail:
            'Drawwwy-Back (Go) y Drawwwy-Front (React) evolucionan con despliegues independientes y contratos JSON bien delimitados.',
        },
        {
          title: 'Control de concurrencia y optimización de consultas',
          detail:
            'Se diseñó la capa de persistencia en Go + PostgreSQL cuidando operaciones concurrentes de guardado y lecturas rápidas de tableros.',
        },
      ],
      outcomes: [
        'Aplicación funcional desplegada públicamente en drawwwy.vercel.app.',
        'Código abierto y auditable tanto en el repositorio backend como en el frontend.',
      ],
      diagram: {
        caption: 'Arquitectura desacoplada de Drawwwy',
        nodes: [
          {
            id: 'front',
            label: 'Drawwwy Front',
            sublabel: 'React · Vercel',
            layer: 'client',
            summary: 'Lienzo interactivo para modelar diagramas y gestionar tableros por usuario.',
            decisions: ['Despliegue continuo independiente en Vercel.'],
            tech: ['React', 'Vercel'],
          },
          {
            id: 'oauth',
            label: 'Google OAuth',
            sublabel: 'Identidad',
            layer: 'ops',
            summary: 'Autenticación sin contraseñas locales mediante cuentas de Google.',
            decisions: ['Reduce superficie de riesgo al delegar credenciales a OAuth 2.0.'],
            tech: ['Google OAuth 2.0'],
          },
          {
            id: 'goback',
            label: 'Drawwwy Back',
            sublabel: 'Go REST API',
            layer: 'service',
            summary: 'API en Go encargada de sesiones, lógica de concurrencia y serialización de tableros.',
            decisions: ['Manejo seguro de concurrencia y optimización de componentes backend.'],
            tech: ['Go', 'Concurrencia', 'REST'],
          },
          {
            id: 'pg',
            label: 'PostgreSQL',
            sublabel: 'Tableros y usuarios',
            layer: 'data',
            summary: 'Persistencia relacional de cuentas y tableros optimizada para lectura/escritura rápida.',
            decisions: ['Consultas optimizadas para recuperación ágil de tableros.'],
            tech: ['PostgreSQL'],
          },
        ],
        edges: [
          { from: 'front', to: 'oauth', label: 'Login' },
          { from: 'front', to: 'goback', label: 'API REST' },
          { from: 'goback', to: 'pg', label: 'Persistencia' },
        ],
      },
    },
    {
      slug: 'tucasa',
      order: '04',
      title: 'TuCasa',
      badge: '8★ GitHub',
      role: 'Backend Developer',
      period: 'Ago 2025 – Dic 2025',
      featured: false,
      summary:
        'Plataforma inmobiliaria con publicación de venta/alquiler, flujo de solicitud de avalúos y análisis de precios históricos construida con Spring Boot y PostgreSQL.',
      highlights: [
        'API REST en Spring Boot y modelo relacional en PostgreSQL para inmuebles, avalúos e históricos.',
        'Estandarización de componentes backend para mantenimiento y escalabilidad.',
      ],
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API'],
      github: 'https://github.com/Frosmin/TuCasa',
      problem:
        'Centralizar ofertas de venta y alquiler inmobiliario incorporando trazabilidad histórica de precios y solicitudes formales de avalúo.',
      architectureSummary:
        'Backend en Java/Spring Boot conectado a PostgreSQL, consumido por un frontend moderno en Next.js/TypeScript.',
      decisions: [
        {
          title: 'Histórico de precios separado de la publicación activa',
          detail: 'Permite consultar evolución del mercado sin perder información al editar ofertas.',
        },
        {
          title: 'Estandarización de DTOs y servicios en Spring Boot',
          detail: 'Facilitó la integración en paralelo con el equipo de frontend.',
        },
      ],
      outcomes: [
        'Proyecto colaborativo destacado con 8 estrellas en GitHub.',
        'Base relacional consistente para avalúos y análisis histórico.',
      ],
    },
    {
      slug: 'pyground',
      order: '05',
      title: 'Pyground',
      badge: 'Backend',
      role: 'Backend Developer',
      period: '2025',
      featured: false,
      summary:
        'Plataforma educativa en Spring Boot y PostgreSQL para organizar clases de programación, recursos didácticos, hilos de comentarios y seguimiento por gestión académica.',
      highlights: [
        'API REST en Spring Boot estructurada por dominio académico sobre PostgreSQL.',
        'Seguimiento de material y comentarios preservando historial por gestión.',
      ],
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API'],
      github: 'https://github.com/Byskull2000/Pyground',
      problem:
        'Centralizar material de cursos de programación y retroalimentación docente-estudiante separando cada gestión académica.',
      architectureSummary:
        'Servicios REST en Java + Spring Boot integrados con un cliente web en TypeScript y persistencia en PostgreSQL.',
      decisions: [
        {
          title: 'Modelado por gestión académica',
          detail: 'Permite reutilizar estructura de cursos sin sobrescribir comentarios ni avances previos.',
        },
      ],
      outcomes: [
        'Backend estable y modular para administración de material educativo.',
      ],
    },
    {
      slug: 'fest-finder',
      order: '06',
      title: 'Fest Finder',
      badge: 'Backend',
      role: 'Backend Developer',
      period: 'Ago 2024 – Dic 2024',
      featured: false,
      summary:
        'API REST en Django y PostgreSQL para aplicación móvil de ocio nocturno con geolocalización en tiempo real, autenticación por roles, verificación y reseñas.',
      highlights: [
        'Autenticación basada en roles y verificación de usuarios/establecimientos en Django.',
        'Integración de servicios de geolocalización para descubrimiento de eventos cercanos.',
      ],
      tech: ['Python', 'Django', 'PostgreSQL', 'Geolocalización'],
      github: 'https://github.com/FestFinderTeam/FestFinder',
      problem:
        'Ofrecer descubrimiento móvil geolocalizado de eventos y locales con reseñas confiables y control de identidad.',
      architectureSummary:
        'API REST construida en Python/Django respaldada por PostgreSQL sirviendo a un cliente móvil en TypeScript.',
      decisions: [
        {
          title: 'Control de roles y verificación en capa de API',
          detail: 'Separa permisos entre asistentes, dueños de locales y moderación de reseñas.',
        },
      ],
      outcomes: [
        'Backend completo para geolocalización, gestión de eventos y reseñas móviles.',
      ],
    },
  ],
  en: [
    {
      slug: 'atrevida-fit',
      order: '01',
      title: 'Atrevida Fit',
      badge: 'Production',
      role: 'Backend Developer',
      period: 'Apr 2026 – Present',
      featured: true,
      summary:
        'Production REST API (Go + Gin + PostgreSQL) replacing legacy Google Sheets workflows for multi-location bookings, treatments, promotional snapshots, and historical data.',
      highlights: [
        'Migrated core operations from Google Sheets to PostgreSQL with promotional pricing snapshots.',
        'Role-based admin controls (admin_sys), soft deletes, and Git hooks auto-regenerating Swagger docs.',
      ],
      tech: ['Go', 'Gin', 'PostgreSQL', 'Swagger (swaggo)', 'Git Hooks'],
      live: 'https://www.atrevida.fit/',
      github: 'https://github.com/Oxtrum/AtrevidaBack',
      previews: [
        {
          label: 'Live site',
          src: '/previews/atrevida-fit.png',
          caption: 'atrevida.fit — live production site backed by the Go + PostgreSQL REST API.',
        },
      ],
      problem:
        'Bookings, catalog, and promotional combos previously relied on Google Sheets, creating consistency risks across multiple branches and making historical price tracking unreliable.',
      architectureSummary:
        'A modular Go + Gin REST API backed by PostgreSQL separating active /bd/* routes from deprecated legacy endpoints, enforcing admin_sys RBAC on mutations and keeping OpenAPI docs synced via Git hooks.',
      decisions: [
        {
          title: 'Immutable service & pricing snapshots for combos',
          detail:
            'Creating or updating a promotion stores service snapshots and pricing policy so future catalog edits never distort historical bookings.',
        },
        {
          title: 'Soft deletion for operational auditability',
          detail:
            'DELETE /bd/combos/:id logically deactivates combos while preserving referential integrity across past bookings.',
        },
        {
          title: 'Automated Swagger regeneration via Git Hooks (.githooks/)',
          detail:
            'Versioned pre-commit and pre-push hooks regenerate docs/ via swaggo and block stale pushes, keeping API contracts always accurate.',
        },
      ],
      outcomes: [
        'Live production backend powering atrevida.fit with always-in-sync OpenAPI documentation.',
        'Clean deprecation path off legacy Google Sheets endpoints into relational PostgreSQL tables.',
        'Repository-level engineering guardrails (AGENTS.md & copilot-instructions.md) enforcing doc hygiene.',
      ],
      diagram: {
        caption: 'High-level architecture of the Atrevida Fit backend',
        nodes: [
          {
            id: 'web',
            label: 'Web Client',
            sublabel: 'atrevida.fit',
            layer: 'client',
            summary: 'Production website consuming service catalog, active promos, and booking calendar.',
            decisions: ['Decoupled integration driven by auto-generated OpenAPI specs.'],
            tech: ['HTTPS', 'REST JSON'],
          },
          {
            id: 'api',
            label: 'Go + Gin API',
            sublabel: 'AtrevidaBack',
            layer: 'service',
            summary: 'Business rules engine covering bookings, branches, combos, and admin_sys RBAC.',
            decisions: [
              'Explicit boundary between active /bd/* routes and deprecated legacy endpoints.',
              'RBAC middleware protecting administrative mutations.',
            ],
            tech: ['Go', 'Gin', 'RBAC admin_sys'],
          },
          {
            id: 'db',
            label: 'PostgreSQL',
            sublabel: 'Relational store',
            layer: 'data',
            summary: 'Normalized relational schema for branches, treatments, bookings, payments, and promo snapshots.',
            decisions: [
              'Pricing/service snapshots inside promotional combos.',
              'Logical deletion (soft delete) for historical integrity.',
            ],
            tech: ['PostgreSQL', 'SQL', 'Snapshots'],
          },
          {
            id: 'hooks',
            label: 'Swagger + Git Hooks',
            sublabel: '.githooks + swaggo',
            layer: 'ops',
            summary: 'Versioned automation regenerating /swagger/index.html whenever API annotations change.',
            decisions: [
              'pre-commit regenerates and stages docs/.',
              'pre-push blocks pushes if generated docs drift.',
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
          engineeringNote: 'Replaced slow Google Sheets polling with indexed PostgreSQL queries.',
        },
        {
          method: 'GET',
          path: '/bd/combos/:id',
          auth: 'Public',
          summary: 'Fetches an active promotional combo along with enabled branches and service snapshots.',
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
          summary: 'Creates a complete promotional combo with assigned branches and automatic total calculation.',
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
          engineeringNote: 'Protected by admin_sys RBAC; line updates recalculate totals atomically.',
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
      title: 'ElectoCluster',
      badge: 'Data Science',
      role: 'Data Science & ML Developer',
      period: '2025 – 2026',
      featured: true,
      summary:
        'Interactive Streamlit experimentation suite for demographically weighted voter segmentation on 1,706 records and 28 variables from the LAPOP Bolivia 2023 survey.',
      highlights: [
        'Reproducible benchmark across 3 weighted algorithms: WKMedoids, W-Hierarchical, and W-DBSCAN.',
        'Configurable pipeline (cleaning, IQR outliers, weight sensitivity) and automated validation suite.',
      ],
      tech: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit', 'Weighted Clustering'],
      github: 'https://github.com/PHansLM/electocluster',
      previews: [
        {
          label: 'Overview',
          src: { dark: '/previews/electocluster-home-dark.jpg', light: '/previews/electocluster-home-light.jpg' },
          caption: '5-stage experimentation flow over LAPOP Bolivia 2023 (1,706 records · 28 variables · 3 algorithms).',
        },
        {
          label: 'Pipeline',
          src: { dark: '/previews/electocluster-pipeline-dark.png', light: '/previews/electocluster-pipeline-light.png' },
          caption: 'Configurable preprocessing UI: cleaning, missing-data imputation, feature engineering, and IQR outlier detection.',
        },
        {
          label: 'Distribution',
          src: { dark: '/previews/electocluster-distribucion-dark.png', light: '/previews/electocluster-distribucion-light.png' },
          caption: 'Categorical cluster distribution vs total population with percentage-point deltas.',
        },
        {
          label: 'Means',
          src: { dark: '/previews/electocluster-medias-dark.png', light: '/previews/electocluster-medias-light.png' },
          caption: 'Cluster descriptive statistics and mean-difference chart against the full dataset.',
        },
      ],
      problem:
        'Standard clustering treats all survey variables equally and often produces misleading global rankings when comparing partition methods against density-based methods with noise (DBSCAN) on real data with missing values.',
      architectureSummary:
        'A modular Python pipeline (preprocessing, weighting, clustering, reporting) surfaced through a 5-step Streamlit UI with full parameter traceability and an automated validation harness.',
      decisions: [
        {
          title: 'No misleading global ranking across incompatible metrics',
          detail:
            'W-DBSCAN retains its own evaluation population and noise ratio; the UI surfaces coverage and noise transparently instead of forcing apples-to-oranges comparisons.',
        },
        {
          title: 'Automated canonical validation suite (validate_iteration5.py)',
          detail:
            'Supports --quick, --sample, --full, and --streamlit modes to verify module contracts, weight sensitivity hashes, and UI rendering.',
        },
        {
          title: 'Analyst-friendly semantic cluster profiles',
          detail:
            'Translates clusters into percentage-point deltas and mean deviations relative to the overall population.',
        },
      ],
      outcomes: [
        'UMSS 2026 capstone project with reproducible methodological evidence across 1,706 real LAPOP records.',
        'Full dark/light Streamlit app exporting consolidated runs to results/suites/.',
        'Documented weight sensitivity experiments covering ARI, geometry metrics, and noise coverage.',
      ],
      diagram: {
        caption: 'Data & experimentation pipeline in ElectoCluster',
        nodes: [
          {
            id: 'lapop',
            label: 'LAPOP 2023 Dataset',
            sublabel: '1,706 rows · 28 vars',
            layer: 'data',
            summary: 'AmericasBarometer Bolivia 2023 survey (.dta excluded from Git per data policy).',
            decisions: ['Strict separation between raw inputs (data/raw) and processed outputs (data/processed).'],
            tech: ['LAPOP .dta', 'CSV'],
          },
          {
            id: 'prep',
            label: 'Preprocessing',
            sublabel: 'Cleaning + IQR',
            layer: 'service',
            summary: 'Range validation, missing-value imputation, derived indices, and IQR outlier flagging.',
            decisions: ['Outliers are flagged in reports rather than silently dropped.'],
            tech: ['Pandas', 'NumPy', 'IQR'],
          },
          {
            id: 'cluster',
            label: 'Weighted Engine',
            sublabel: '3 algorithms',
            layer: 'service',
            summary: 'Individual or canonical suite runs across WKMedoids, W-Hierarchical, and W-DBSCAN.',
            decisions: ['Fixed-parameter weight sensitivity analysis and isolated evaluation space for W-DBSCAN.'],
            tech: ['Scikit-learn', 'WKMedoids', 'W-DBSCAN'],
          },
          {
            id: 'ui',
            label: 'Streamlit + Tests',
            sublabel: '5 views + test suite',
            layer: 'client',
            summary: 'Dark/light interactive dashboard for semantic profiles plus validate_iteration5.py.',
            decisions: ['Automated module contract and Streamlit page verification.'],
            tech: ['Streamlit', 'validate_iteration5.py'],
          },
        ],
        edges: [
          { from: 'lapop', to: 'prep', label: 'Ingestion' },
          { from: 'prep', to: 'cluster', label: 'Weighted matrix' },
          { from: 'cluster', to: 'ui', label: 'Suites & profiles' },
        ],
      },
    },
    {
      slug: 'drawwwy',
      order: '03',
      title: 'Drawwwy',
      badge: 'Backend · Go',
      role: 'Backend Developer',
      period: 'Jun 2026 – Present',
      featured: true,
      summary:
        'Visual architecture & diagramming web platform powered by a Go REST API with concurrency handling, relational board persistence in PostgreSQL, and Google OAuth.',
      highlights: [
        'Concurrency handling and relational board persistence in Go + PostgreSQL.',
        'Backend query optimization and Google OAuth authentication.',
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
        'Deliver a low-latency backend for an interactive diagram editor that safely handles concurrent board persistence and per-user authentication.',
      architectureSummary:
        'Decoupled architecture connecting a React frontend on Vercel with a Go REST API backed by PostgreSQL and Google OAuth 2.0.',
      decisions: [
        {
          title: 'Clean backend/frontend repository boundary',
          detail:
            'Drawwwy-Back (Go) and Drawwwy-Front (React) deploy independently over explicit JSON contracts.',
        },
        {
          title: 'Concurrency control & query optimization',
          detail:
            'Designed board persistence in Go + PostgreSQL for safe concurrent saves and fast workspace retrieval.',
        },
      ],
      outcomes: [
        'Live public web app deployed at drawwwy.vercel.app.',
        'Open-source, auditable repositories for both backend and frontend.',
      ],
      diagram: {
        caption: 'Decoupled architecture of Drawwwy',
        nodes: [
          {
            id: 'front',
            label: 'Drawwwy Front',
            sublabel: 'React · Vercel',
            layer: 'client',
            summary: 'Interactive visual canvas for modeling architectures and managing user boards.',
            decisions: ['Independent CI/CD deployment on Vercel.'],
            tech: ['React', 'Vercel'],
          },
          {
            id: 'oauth',
            label: 'Google OAuth',
            sublabel: 'Identity',
            layer: 'ops',
            summary: 'Passwordless sign-in delegated to Google OAuth 2.0.',
            decisions: ['Minimizes credential risk by avoiding custom password storage.'],
            tech: ['Google OAuth 2.0'],
          },
          {
            id: 'goback',
            label: 'Drawwwy Back',
            sublabel: 'Go REST API',
            layer: 'service',
            summary: 'Go API handling sessions, concurrency logic, and board persistence.',
            decisions: ['Concurrency-safe board updates and backend performance tuning.'],
            tech: ['Go', 'Concurrency', 'REST'],
          },
          {
            id: 'pg',
            label: 'PostgreSQL',
            sublabel: 'Users & boards',
            layer: 'data',
            summary: 'Relational storage for accounts and diagram boards tuned for fast lookups.',
            decisions: ['Optimized SQL queries for workspace loading.'],
            tech: ['PostgreSQL'],
          },
        ],
        edges: [
          { from: 'front', to: 'oauth', label: 'Sign-in' },
          { from: 'front', to: 'goback', label: 'REST API' },
          { from: 'goback', to: 'pg', label: 'Persistence' },
        ],
      },
    },
    {
      slug: 'tucasa',
      order: '04',
      title: 'TuCasa',
      badge: '8★ GitHub',
      role: 'Backend Developer',
      period: 'Aug 2025 – Dec 2025',
      featured: false,
      summary:
        'Real-estate platform featuring property sale/rental listings, appraisal request workflows, and historical price analysis built with Spring Boot and PostgreSQL.',
      highlights: [
        'Spring Boot REST API and PostgreSQL schema for properties, appraisals, and historical pricing.',
        'Standardized backend components for maintainability and team scalability.',
      ],
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API'],
      github: 'https://github.com/Frosmin/TuCasa',
      problem:
        'Centralize property sale and rental listings while offering structured appraisal requests and historical price tracking.',
      architectureSummary:
        'Java/Spring Boot REST backend backed by PostgreSQL, consumed by a Next.js/TypeScript client.',
      decisions: [
        {
          title: 'Dedicated historical pricing records',
          detail: 'Preserves market trend visibility even as active property listings are updated.',
        },
        {
          title: 'Standardized DTO and service layers',
          detail: 'Enabled smooth parallel integration with frontend teammates.',
        },
      ],
      outcomes: [
        'Highlighted team project with 8 GitHub stars.',
        'Clean relational backbone for appraisals and historical price queries.',
      ],
    },
    {
      slug: 'pyground',
      order: '05',
      title: 'Pyground',
      badge: 'Backend',
      role: 'Backend Developer',
      period: '2025',
      featured: false,
      summary:
        'Programming education platform built in Spring Boot and PostgreSQL for courses, learning resources, discussions, and term-based progress tracking.',
      highlights: [
        'Domain-structured Spring Boot REST API backed by PostgreSQL.',
        'Term-scoped resource and comment tracking preserving course history.',
      ],
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API'],
      github: 'https://github.com/Byskull2000/Pyground',
      problem:
        'Organize programming course materials and student-instructor discussions across distinct academic terms.',
      architectureSummary:
        'Spring Boot REST services paired with a TypeScript web frontend and PostgreSQL database.',
      decisions: [
        {
          title: 'Academic-term relational scoping',
          detail: 'Allows course templates to span terms without overwriting prior discussions.',
        },
      ],
      outcomes: [
        'Maintainable backend supporting structured classroom tracking.',
      ],
    },
    {
      slug: 'fest-finder',
      order: '06',
      title: 'Fest Finder',
      badge: 'Backend',
      role: 'Backend Developer',
      period: 'Aug 2024 – Dec 2024',
      featured: false,
      summary:
        'Django + PostgreSQL REST API powering a mobile nightlife discovery app with real-time geolocation, role-based authentication, venue verification, and reviews.',
      highlights: [
        'Role-based authentication and venue/user verification in Django.',
        'Geolocation integration for real-time nearby event and venue discovery.',
      ],
      tech: ['Python', 'Django', 'PostgreSQL', 'Geolocation'],
      github: 'https://github.com/FestFinderTeam/FestFinder',
      problem:
        'Provide a mobile client with reliable, geolocated nightlife venues and events backed by verified reviews.',
      architectureSummary:
        'Python/Django REST API backed by PostgreSQL serving a TypeScript mobile app.',
      decisions: [
        {
          title: 'API-layer role separation and verification',
          detail: 'Separates attendee, venue owner, and review moderation capabilities.',
        },
      ],
      outcomes: [
        'End-to-end backend supporting geolocation, events, and mobile reviews.',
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
