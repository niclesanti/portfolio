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
    'REST APIs',
    'Supabase'
  ],
  data: ['PostgreSQL', 'MongoDB', 'MySQL', 'Flyway'],
  architecture: ['Modular monolith', 'Microservices', 'Event-Driven', 'RabbitMQ'],
  testing: ['JUnit 5', 'Mockito', 'Testcontainers', 'JaCoCo'],
  devops: ['Docker', 'Git', 'GitHub','GitHub Actions', 'Cloudflare', 'Oracle Cloud', 'AWS'],
  observability: ['Prometheus', 'Grafana', 'Loki'],
  frontend: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
};

const sicuraStack = ['React', 'TypeScript', 'Tailwind CSS', 'PrimeReact', 'Supabase', 'PostgreSQL', 'Cloudflare'];

export const PROFILE: Record<Lang, Profile> = {
  en: {
    intro:
      'Backend-focused software developer and advanced Information Systems Engineering student. I work from domain analysis to deployment, with tests, security and documentation as part of the job.',
    about: [
      'I am a **software developer** and an advanced **Information Systems Engineering** student at UTN (Universidad Tecnológica Nacional, Santa Fe). **I have passed 100% of my courses** and I am working on my final degree project.',
      'I specifically prefer **backend** development because that is where the logic that solves the user’s problem lives, and it is also where I have the strongest knowledge and judgment: analyzing the domain, modeling data, designing maintainable and scalable architectures, securing every layer, setting up the infrastructure that runs it, and implementing and validating the code. I can also take on Full-Stack projects, as shown in the experience and projects sections.',
      'I work end to end, from interviewing the client and writing user stories to CI pipelines and deployment.',
      'I also bring AI agents into my workflow: specs, persistent memory across sessions, Jira integration and a mix of human and agent reviews based on how critical each change is. The agent executes; analysis and design decisions and validation stay with me.',
    ],
    facts: [
      { label: 'Based in', value: 'Santa Fe and Rosario, Argentina' },
      { label: 'Availability', value: 'Full-time · remote, hybrid or on-site' },
      { label: 'Degree', value: 'Information Systems Engineering, UTN FRSF (final project in progress)' },
      { label: 'GPA', value: '8.05 / 10' },
      { label: 'Courses passed', value: '41 (100% completed)' },
    ],
    howIWork: [
      {
        title: 'Ownership',
        body: 'Responsibility is my strongest trait: I deliver what I commit to, on time and as agreed.',
      },
      {
        title: 'Proactivity',
        body: 'I like to take the initiative. At Sicura I volunteered to lead and train a group of high-school interns, and I propose improvements and look for solutions beyond the assigned tickets.',
      },
      {
        title: 'Communication',
        body: 'I keep the team and stakeholders in the loop with decisions that are made and documented. I like to take the lead in ceremonies and demos: showing progress, explaining decisions and proposing alternatives.',
      },
    ],
    learning: [
      'Optimizing my development workflow by integrating AI agents and harnesses.',
      'AWS cloud services (aiming for certifications)',
      'English (goal: reach level B1 in 2027 and get it certified)',
    ],
    languages: [
      'Spanish: native',
      'English: intermediate reading and writing, basic speaking (studying B1 at Social English Institute in 2027)',
    ],
    experience: [
      {
        company: 'Sicura S.R.L.',
        role: 'Full-Stack Software Developer (Internship)',
        period: 'Sep 2026 – Dec 2026',
        location: 'Santa Fe, Argentina · Hybrid',
        summary:
          'Sole developer, guided by a technical lead, of Proyecto 60: in charge of the analysis, design and development of the MVP of a web platform (PWA) that digitizes and streamlines the daily operations of private-security guards and supervisors, from domain discovery to deployment. It is now in production with 4 pilot users.',
        highlights: [
          'Contributed to the functional analysis: domain discovery, information-flow analysis, proposed use cases and wrote user stories.',
          'Designed and documented the platform architecture. Evaluated technology and service alternatives against the needs, prioritizing free-tier and open-source options.',
          'Built the MVP. Validated and verified the code with unit tests and test cases.',
          'Applied security at every layer: role-restricted access to data and features, with JWT authentication and authorization and RLS in the database.',
          'Organized the work following agile methodologies, presenting weekly progress to the partners to validate it and prioritize features.',
          'Integrated a harness into the project that implements a Spec-Driven Development workflow, to streamline the work and work systematically.',
          'Volunteered to lead a group of high-school interns and gave talks on agile methodologies and AI-assisted development.',
        ],
        stack: sicuraStack,
      },
    ],
    education: [
      {
        institution: 'Universidad Tecnológica Nacional, Facultad Regional Santa Fe',
        degree: 'Information Systems Engineering',
        period: '2021 - 2027 (expected)',
        detail: 'All coursework completed (100% of courses passed); final degree project in progress (defense expected May 2027).',
      },
      {
        institution: 'E.E.T.P. N.º 451, Avellaneda, Santa Fe',
        degree: 'Technician in Electromechanical Equipment and Installations',
        period: '2013 - 2018',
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
        area: 'Management & development practices',
        items: ['Agile methods', 'Jira', 'Spec-Driven Development', 'Organic-Driven Development', 'Harnesses'],
      },
    ],
  },
  es: {
    intro:
      'Desarrollador de software con foco en backend y estudiante avanzado de Ingeniería en Sistemas de Información. Trabajo desde el análisis del dominio hasta el deploy, con tests, seguridad y documentación como parte del trabajo.',
    about: [
      'Soy **desarrollador de software** y estudiante avanzado de **Ingeniería en Sistemas de Información** en la UTN (Universidad Tecnológica Nacional, Santa Fe). **Aprobé el 100% de las materias** y me encuentro desarrollando el Proyecto Final de Carrera.',
      'Puntualmente prefiero el desarrollo **backend** porque ahí está la lógica que resuelve el problema del usuario, donde además tengo una mayor base de conocimientos y criterios: analizar el dominio, modelar datos, diseñar arquitecturas mantenibles y escalables, asegurar cada capa, montar la infraestructura que lo sostiene, implementar y validar el código. También puedo llevar adelante proyectos Full-Stack, como menciono en la sección de experiencia y proyectos.',
      'Trabajo de punta a punta, desde entrevistar al cliente y escribir historias de usuario hasta los pipelines de CI y el deploy.',
      'También integro agentes de IA a mi flujo de trabajo: specs, memoria persistente entre sesiones, integración con Jira y combinación de revisiones humanas y agénticas en base a su nivel de criticidad. El agente ejecuta; las decisiones de análisis, diseño y la validación son mías.',
    ],
    facts: [
      { label: 'Ubicación', value: 'Santa Fe y Rosario, Argentina' },
      { label: 'Disponibilidad', value: 'Full-time · remoto, híbrido o presencial' },
      { label: 'Carrera', value: 'Ingeniería en Sistemas de Información, UTN FRSF (Proyecto Final en curso)' },
      { label: 'Promedio', value: '8,05 / 10' },
      { label: 'Materias aprobadas', value: '41 (completado 100%)' },
    ],
    howIWork: [
      {
        title: 'Responsabilidad',
        body: 'Es mi mayor virtud: cumplo con lo que me comprometo en tiempo y forma.',
      },
      {
        title: 'Proactividad',
        body: 'Me gusta tomar la iniciativa constantemente. En Sicura me ofrecí a liderar y capacitar a un grupo de pasantes de secundaria, además propongo mejoras y busco soluciones más allá de los tickets asignados.',
      },
      {
        title: 'Comunicación',
        body: 'Mantengo al equipo y a los interesados al tanto con decisiones tomadas y documentadas. Me gusta tomar la iniciativa en las diferentes ceremonias y demos, mostrar avances, explicar decisiones y plantear alternativas.',
      },
    ],
    learning: [
      'Optimizar mi flujo de desarrollo integrando agentes de IA y arneses.',
      'Servicios cloud de AWS (con objetivo de conseguir certificaciones)',
      'Inglés (objetivo: alcanzar nivel B1 en 2027 y certificarlo)',
    ],
    languages: [
      'Español: nativo',
      'Inglés: lectura y escritura intermedia, oral básico (cursando B1 en Social English Institute en 2027)',
    ],
    experience: [
      {
        company: 'Sicura S.R.L.',
        role: 'Desarrollador de Software Full-Stack (Pasantía)',
        period: 'Sep 2026 – Dic 2026',
        location: 'Santa Fe, Argentina · Híbrido',
        summary:
          'Único desarrollador, guiado por un líder técnico, de Proyecto 60: Encargado del análisis, diseño y desarrollo de un MVP de una plataforma web (PWA) para digitalizar y optimizar la operación diaria de vigiladores y supervisores de seguridad privada, desde el relevamiento del dominio hasta el deploy. Hoy está en producción con 4 usuarios piloto.',
        highlights: [
          'Colaboré en el análisis funcional: relevé el dominio, analicé flujos de información, propuse casos de uso, redacté historias de usuario.',
          'Diseñé y documenté la arquitectura de la plataforma. Evalué alternativas sobre tecnologías y servicios en base a las necesidades, priorizando los gratuitos y open source.',
          'Desarrollé el MVP. Validé y verifiqué el código con tests unitarios y casos de prueba.',
          'Apliqué seguridad en todas las capas: acceso a datos y funcionalidades restringidos por rol, con autenticación y autorización mediante JWT y RLS en la base de datos.',
          'Organicé el trabajo siguiendo metodologías ágiles, presentando avances semanales a los socios para validarlos y priorizar funcionalidades.',
          'Integré un arnés al proyecto que implementa un flujo de Spec-Driven Development, para optimizar el flujo de trabajo y trabajar de manera sistemática.',
          'Me ofrecí a liderar un grupo de pasantes de secundaria y di charlas sobre metodologías ágiles y desarrollo asistido por IA.',
        ],
        stack: sicuraStack,
      },
    ],
    education: [
      {
        institution: 'Universidad Tecnológica Nacional, Facultad Regional Santa Fe',
        degree: 'Ingeniería en Sistemas de Información',
        period: '2021 - 2027 (estimado)',
        detail: 'Cursado completo (materias 100% aprobadas); Proyecto Final de Carrera en curso (defensa estimada para mayo de 2027).',
      },
      {
        institution: 'E.E.T.P. N.º 451, Avellaneda, Santa Fe',
        degree: 'Técnico en Equipos e Instalaciones Electromecánicas',
        period: '2013 - 2018',
      },
    ],
    skills: [
      { area: 'Backend', items: skillItems.backend, core: true },
      { area: 'Datos', items: skillItems.data, core: true },
      {
        area: 'Arquitectura y mensajería',
        items: ['Monolito modular', 'Microservicios', 'Event-Driven', 'RabbitMQ'],
        core: true,
      },
      { area: 'Testing', items: skillItems.testing },
      { area: 'DevOps e infraestructura', items: skillItems.devops, core: true },
      { area: 'Observabilidad', items: skillItems.observability },
      { area: 'Frontend', items: skillItems.frontend },
      {
        area: 'Gestión y prácticas de desarrollo',
        items: ['Métodos ágiles', 'Jira', 'Spec-Driven Development', 'Organic-Driven Development', 'Arneses'],
      },
    ],
  },
};
