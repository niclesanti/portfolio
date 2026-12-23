// Profile content (about, experience, skills, education) per locale.
// Identity copy (name, role, tagline, links) lives in src/site.config.ts.
import type { Lang } from '@/i18n/ui';

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  detail?: string;
}

export interface SkillGroup {
  area: string;
  items: string[];
  /** Core groups are the only ones shown on the home page; About lists them all. */
  core?: boolean;
}

export interface Profile {
  intro: string;
  about: string[];
  facts: { label: string; value: string }[];
  howIWork: { title: string; body: string }[];
  learning: string[];
  languages: string[];
  experience: Experience[];
  education: Education[];
  skills: SkillGroup[];
}

const skillItems = {
  backend: [
    'Java 21',
    'Spring Boot',
    'Spring Security',
    'Spring Data JPA',
    'Spring Modulith',
    'Spring Cloud',
    'REST APIs',
  ],
  data: ['PostgreSQL', 'Row Level Security', 'MongoDB', 'MySQL', 'Flyway'],
  architecture: ['Modular monolith', 'Microservices', 'Domain events', 'RabbitMQ', 'C4 model'],
  testing: ['JUnit 5', 'Mockito', 'Testcontainers', 'JaCoCo'],
  devops: ['Docker', 'Docker Compose', 'GitHub Actions', 'nginx', 'Cloudflare', 'Oracle Cloud'],
  observability: ['Prometheus', 'Grafana', 'Loki', 'OpenTelemetry', 'Micrometer'],
  frontend: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Supabase'],
};

const sicuraStack = ['React', 'TypeScript', 'Tailwind CSS', 'PrimeReact', 'Supabase', 'PostgreSQL', 'Cloudflare'];

export const PROFILE: Record<Lang, Profile> = {
  en: {
    intro:
      'Backend-focused developer and advanced Information Systems Engineering student. I work from domain analysis to deployment, with tests, security and documentation as part of the job.',
    about: [
      'I am a software developer focused on backend development and an advanced Information Systems Engineering student at UTN (Universidad Tecnológica Nacional, Santa Fe). My technical-school background left me with something I still apply every day: I like to understand how a system works and to solve problems methodically.',
      'I lean towards the backend because that is where the logic that solves the user’s problem lives: modeling data, designing architectures that stay maintainable, securing every layer and setting up the infrastructure that runs it. I work end to end, from interviewing the client and writing user stories to CI pipelines and deployment.',
      'I also bring AI agents into my workflow through a process I designed and direct: specs, persistent memory across sessions, Jira integration and human review of every change. The agent executes; design decisions and validation stay with me.',
    ],
    facts: [
      { label: 'Based in', value: 'Santa Fe, Argentina' },
      { label: 'Availability', value: 'Full-time · remote, hybrid or on-site (Santa Fe / Rosario)' },
      { label: 'Degree', value: 'Information Systems Engineering, UTN FRSF (final project in progress)' },
      { label: 'GPA', value: '8.05 / 10' },
    ],
    howIWork: [
      {
        title: 'Ownership',
        body: 'Responsibility is my strongest trait: I follow through on what I commit to, from the first analysis to the deploy.',
      },
      {
        title: 'Proactivity',
        body: 'I look beyond the ticket. At Sicura I volunteered to lead and train a group of high-school interns.',
      },
      {
        title: 'Communication',
        body: 'I keep the team and stakeholders in the loop with user stories, documented decisions and regular demos.',
      },
    ],
    learning: [
      'AI agents and harnesses integrated into the development workflow',
      'AWS cloud services, aiming for a certification',
      'English, currently studying level B1',
    ],
    languages: [
      'Spanish: native',
      'English: intermediate reading and writing, basic speaking (studying B1 at Social English Institute)',
    ],
    experience: [
      {
        company: 'Sicura S.R.L.',
        role: 'Full Stack Software Developer (Internship)',
        period: 'Sep 2026 – Dec 2026',
        location: 'Santa Fe, Argentina · Hybrid',
        summary:
          'Sole developer, guided by a technical lead, of Proyecto 60: the MVP of a web platform (PWA) that digitizes the daily operations of private-security guards and supervisors. It is now in production with 4 pilot users.',
        highlights: [
          'Designed and documented the architecture (C4 model) after evaluating alternatives and costs: PWA vs. native app, Supabase vs. Firebase, Cloudflare vs. Vercel, prioritizing free-tier and open-source services.',
          'Built the MVP end to end for 3 roles: GPS-tracked patrols, incident reports with photos, a panic button and real-time notifications.',
          'Applied security at every layer: JWT authentication, role-based access, PostgreSQL Row Level Security, immutable records and an audit trail of sensitive admin actions. Ran a pentest and fixed the issues it found, including session hijacking.',
          'Took part in the functional analysis: domain discovery with the owners, information flows and user stories.',
          'Organized the work with Scrumban in Jira, with weekly demos to the partners to validate progress and set priorities.',
          'Built a Spec-Driven Development harness around Claude Code, connected to Jira through MCP, to work with AI systematically.',
          'Volunteered to lead a group of high-school interns and gave talks on agile methodologies and AI-assisted development.',
        ],
        stack: sicuraStack,
      },
    ],
    education: [
      {
        institution: 'Universidad Tecnológica Nacional, Facultad Regional Santa Fe',
        degree: 'Information Systems Engineering',
        period: '2021 – 2027 (expected)',
        detail: 'All coursework completed; final degree project in progress (defense expected May 2027). GPA 8.05 / 10.',
      },
      {
        institution: 'E.E.T.P. N.º 451, Avellaneda, Santa Fe',
        degree: 'Technician in Electromechanical Equipment and Installations',
        period: '2018',
      },
    ],
    skills: [
      { area: 'Backend', items: skillItems.backend, core: true },
      { area: 'Data', items: skillItems.data, core: true },
      { area: 'Architecture & messaging', items: skillItems.architecture, core: true },
      { area: 'Testing', items: skillItems.testing },
      { area: 'DevOps & infrastructure', items: skillItems.devops, core: true },
      { area: 'Observability', items: skillItems.observability },
      { area: 'Frontend', items: skillItems.frontend },
      {
        area: 'Practices',
        items: ['Scrumban', 'Jira', 'User stories', 'Spec-Driven Development', 'AI-assisted development'],
      },
    ],
  },
  es: {
    intro:
      'Desarrollador con foco en backend y estudiante avanzado de Ingeniería en Sistemas de Información. Trabajo desde el análisis del dominio hasta el deploy, con tests, seguridad y documentación como parte del trabajo.',
    about: [
      'Soy desarrollador de software con foco en backend y estudiante avanzado de Ingeniería en Sistemas de Información en la UTN (Universidad Tecnológica Nacional, Santa Fe). Mi formación técnica previa me dejó algo que aplico todos los días: me gusta entender cómo funciona un sistema y resolver problemas de forma ordenada.',
      'Prefiero el backend porque ahí está la lógica que resuelve el problema del usuario: modelar datos, diseñar arquitecturas que se puedan mantener, asegurar cada capa y montar la infraestructura que lo sostiene. Trabajo de punta a punta, desde entrevistar al cliente y escribir historias de usuario hasta los pipelines de CI y el deploy.',
      'También integro agentes de IA a mi flujo de trabajo mediante un proceso que diseñé y dirijo: specs, memoria persistente entre sesiones, integración con Jira y revisión humana de cada cambio. El agente ejecuta; las decisiones de diseño y la validación son mías.',
    ],
    facts: [
      { label: 'Ubicación', value: 'Santa Fe, Argentina' },
      { label: 'Disponibilidad', value: 'Full-time · remoto, híbrido o presencial (Santa Fe / Rosario)' },
      { label: 'Carrera', value: 'Ingeniería en Sistemas de Información, UTN FRSF (Proyecto Final en curso)' },
      { label: 'Promedio', value: '8,05 / 10' },
    ],
    howIWork: [
      {
        title: 'Responsabilidad',
        body: 'Es mi mayor virtud: cumplo con lo que me comprometo, desde el primer análisis hasta el deploy.',
      },
      {
        title: 'Proactividad',
        body: 'Voy más allá de la tarea asignada. En Sicura me ofrecí a liderar y capacitar a un grupo de pasantes de secundaria.',
      },
      {
        title: 'Comunicación',
        body: 'Mantengo al equipo y a los interesados al tanto con historias de usuario, decisiones documentadas y demos periódicas.',
      },
    ],
    learning: [
      'Agentes de IA y harnesses integrados al flujo de desarrollo',
      'Servicios cloud de AWS, con el objetivo de certificarme',
      'Inglés, cursando el nivel B1',
    ],
    languages: [
      'Español: nativo',
      'Inglés: lectura y escritura intermedia, oral básico (cursando B1 en Social English Institute)',
    ],
    experience: [
      {
        company: 'Sicura S.R.L.',
        role: 'Desarrollador de Software Full Stack (Pasantía)',
        period: 'Sep 2026 – Dic 2026',
        location: 'Santa Fe, Argentina · Híbrido',
        summary:
          'Único desarrollador, guiado por un líder técnico, de Proyecto 60: el MVP de una plataforma web (PWA) que digitaliza la operación diaria de vigiladores y supervisores de seguridad privada. Hoy está en producción con 4 usuarios piloto.',
        highlights: [
          'Diseñé y documenté la arquitectura (modelo C4) tras evaluar alternativas y costos: PWA vs. app nativa, Supabase vs. Firebase, Cloudflare vs. Vercel, priorizando servicios gratuitos y open source.',
          'Desarrollé el MVP de punta a punta para 3 roles: rondas con seguimiento GPS, reporte de incidentes con fotos, botón de pánico y notificaciones en tiempo real.',
          'Apliqué seguridad en todas las capas: autenticación JWT, acceso por rol, Row Level Security en PostgreSQL, registros inmutables y auditoría de acciones sensibles de administradores. Hice un pentest y corregí lo que encontró, incluido un robo de sesión.',
          'Participé en el análisis funcional: relevamiento del dominio con los socios, flujos de información e historias de usuario.',
          'Organicé el trabajo con Scrumban en Jira, con demos semanales a los socios para validar avances y priorizar.',
          'Construí un harness de Spec-Driven Development sobre Claude Code, conectado a Jira por MCP, para trabajar con IA de forma sistemática.',
          'Me ofrecí a liderar un grupo de pasantes de secundaria y di charlas sobre metodologías ágiles y desarrollo asistido por IA.',
        ],
        stack: sicuraStack,
      },
    ],
    education: [
      {
        institution: 'Universidad Tecnológica Nacional, Facultad Regional Santa Fe',
        degree: 'Ingeniería en Sistemas de Información',
        period: '2021 – 2027 (estimado)',
        detail: 'Cursado completo; Proyecto Final de Carrera en curso (defensa estimada para mayo de 2027). Promedio 8,05 / 10.',
      },
      {
        institution: 'E.E.T.P. N.º 451, Avellaneda, Santa Fe',
        degree: 'Técnico en Equipos e Instalaciones Electromecánicas',
        period: '2018',
      },
    ],
    skills: [
      { area: 'Backend', items: skillItems.backend, core: true },
      { area: 'Datos', items: skillItems.data, core: true },
      {
        area: 'Arquitectura y mensajería',
        items: ['Monolito modular', 'Microservicios', 'Eventos de dominio', 'RabbitMQ', 'Modelo C4'],
        core: true,
      },
      { area: 'Testing', items: skillItems.testing },
      { area: 'DevOps e infraestructura', items: skillItems.devops, core: true },
      { area: 'Observabilidad', items: skillItems.observability },
      { area: 'Frontend', items: skillItems.frontend },
      {
        area: 'Prácticas',
        items: ['Scrumban', 'Jira', 'Historias de usuario', 'Spec-Driven Development', 'Desarrollo asistido por IA'],
      },
    ],
  },
};
