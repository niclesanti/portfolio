// Screenshots and architecture diagrams for each work entry, keyed by the
// entry slug (src/content/work/<lang>/<slug>.md). Files live in
// src/assets/projects/<slug>/; see the README there for naming and privacy.
import type { ImageMetadata } from 'astro';
import type { Lang } from '@/i18n/ui';

type Localized = Record<Lang, string>;

export interface Shot {
  image: ImageMetadata;
  caption: Localized;
}

export interface Diagram {
  image: ImageMetadata;
  label: Localized;
  caption: Localized;
  /** Shows a "planned" badge: the diagram describes work not yet delivered. */
  planned?: boolean;
}

export interface ProjectMedia {
  /** Desktop screenshots, in display order; the first one is the cover. */
  screenshots?: Shot[];
  /** Mobile screenshots, shown as phone frames. */
  mobile?: Shot[];
  diagrams?: Diagram[];
}

const files = import.meta.glob<ImageMetadata>('/src/assets/projects/**/*.{png,svg}', {
  eager: true,
  import: 'default',
});

/** Resolves "<slug>/<file>" under src/assets/projects; fails the build if missing. */
function asset(path: string): ImageMetadata {
  const image = files[`/src/assets/projects/${path}`];
  if (!image) throw new Error(`Missing project asset: src/assets/projects/${path}`);
  return image;
}

const shot = (path: string, es: string, en: string): Shot => ({
  image: asset(path),
  caption: { es, en },
});

const media: Record<string, ProjectMedia> = {
  'tire-asset-management': {
    diagrams: [
      {
        image: asset('tire-asset-management/diagrams/01-context.svg'),
        label: { es: 'Contexto', en: 'Context' },
        caption: {
          es: 'Contexto del sistema: usuarios por rol, Cloudflare como borde y Grafana Cloud para la observabilidad.',
          en: 'System context: users by role, Cloudflare at the edge and Grafana Cloud for observability.',
        },
      },
      {
        image: asset('tire-asset-management/diagrams/02-components-connectors.svg'),
        label: { es: 'Componentes', en: 'Components' },
        caption: {
          es: 'Componentes y conectores: la PWA en Cloudflare Workers, la API Spring Boot detrás de un Tunnel, PostgreSQL con un schema por módulo, Flyway y Grafana Alloy.',
          en: 'Components and connectors: the PWA on Cloudflare Workers, the Spring Boot API behind a Tunnel, PostgreSQL with one schema per module, Flyway and Grafana Alloy.',
        },
      },
      {
        image: asset('tire-asset-management/diagrams/03-modules.svg'),
        label: { es: 'Módulos', en: 'Modules' },
        caption: {
          es: 'Módulos de Spring Modulith: llamadas a través de APIs públicas y eventos de dominio hacia la trazabilidad. El trazo punteado indica lo planificado.',
          en: 'Spring Modulith modules: calls through public APIs and domain events into traceability. Dashed lines mark planned work.',
        },
      },
      {
        image: asset('tire-asset-management/diagrams/04-deployment.svg'),
        label: { es: 'Despliegue', en: 'Deployment' },
        caption: {
          es: 'Despliegue: el frontend en Cloudflare Workers y el backend en Docker Compose sobre Amazon Lightsail, sin puertos públicos detrás de un Tunnel, con backups en R2 y deploy desde GitHub Actions.',
          en: 'Deployment: the frontend on Cloudflare Workers and the backend in Docker Compose on Amazon Lightsail, with no public ports behind a Tunnel, backups to R2 and deploys from GitHub Actions.',
        },
      },
    ],
    screenshots: [
      shot(
        'tire-asset-management/01-unit-axle-diagram.png',
        'Unidad de transporte con su diagrama de ejes y la posición de cada neumático.',
        'Transport unit with its axle diagram and the position of every tire.',
      ),
      shot(
        'tire-asset-management/02-tire-position-actions.png',
        'Acciones sobre una posición: reemplazar o desmontar el neumático montado.',
        'Actions on a position: replace or unmount the mounted tire.',
      ),
      shot(
        'tire-asset-management/03-tire-history.png',
        'Historial del neumático: cada evento de su ciclo de vida queda trazado.',
        'Tire history: every lifecycle event is traced.',
      ),
      shot(
        'tire-asset-management/04-tire-detail.png',
        'Ficha técnica y ubicación actual del neumático.',
        'Technical sheet and current location of a tire.',
      ),
      shot(
        'tire-asset-management/05-tires-list.png',
        'Listado de neumáticos con filtros por serie, marca, estado y situación.',
        'Tire list filtered by serial number, brand, status and situation.',
      ),
      shot(
        'tire-asset-management/06-storage-centers.png',
        'Centros de almacenamiento y su stock.',
        'Storage centers and their stock.',
      ),
      shot(
        'tire-asset-management/07-unit-register-form.png',
        'Alta de una unidad: la configuración de ejes genera sus posiciones.',
        'Registering a unit: its axle configuration generates the tire positions.',
      ),
    ],
  },

  'proyecto-60': {
    screenshots: [
      shot(
        'proyecto-60/01-round-gps-track.png',
        'Trayecto GPS de una ronda dibujado sobre el mapa.',
        'GPS track of a round drawn on the map.',
      ),
      shot(
        'proyecto-60/02-round-time-filter.png',
        'El mismo trayecto filtrado por rango horario.',
        'The same track filtered by time range.',
      ),
      shot(
        'proyecto-60/03-incident-geofence.png',
        'Incidente con verificación de distancia: el vigilador estaba a ~120 m del objetivo.',
        'Incident with a distance check: the guard was ~120 m from the site.',
      ),
      shot(
        'proyecto-60/04-incident-evidence.png',
        'Incidente con fotos de evidencia y la ubicación del vigilador.',
        "Incident with photo evidence and the guard's location.",
      ),
      shot(
        'proyecto-60/05-admin-dashboard.png',
        'Panel del administrador: indicadores, incidentes recientes y proveedores a revisar.',
        'Admin dashboard: KPIs, recent incidents and providers needing attention.',
      ),
      shot(
        'proyecto-60/06-round-scheduling.png',
        'Programación semanal de rondas.',
        'Weekly round scheduling.',
      ),
      shot(
        'proyecto-60/07-site-detail.png',
        'Detalle de un objetivo con su ubicación en el mapa.',
        'Site detail with its location on the map.',
      ),
      shot(
        'proyecto-60/08-provider-documents.png',
        'Proveedor con su documentación obligatoria y vencimientos.',
        'Provider with its required documents and expiry dates.',
      ),
      shot(
        'proyecto-60/09-rounds-list.png',
        'Rondas por vigilador, objetivo, horario y duración.',
        'Rounds by guard, site, time and duration.',
      ),
    ],
    mobile: [
      shot(
        'proyecto-60/mobile-01-guard-home.png',
        'Inicio del vigilador: turno, objetivo y botón de pánico.',
        'Guard home: shift, site and panic button.',
      ),
      shot(
        'proyecto-60/mobile-02-start-round.png',
        'Inicio de una ronda con ubicación en vivo.',
        'Starting a round with live location.',
      ),
      shot(
        'proyecto-60/mobile-03-report-incident.png',
        'Reporte de un incidente.',
        'Reporting an incident.',
      ),
      shot(
        'proyecto-60/mobile-04-site-providers.png',
        'Consulta de proveedores del objetivo.',
        'Provider lookup for the current site.',
      ),
    ],
  },

  'personal-finance': {
    screenshots: [
      shot(
        'personal-finance/01-dashboard.png',
        'Panel de datos: balance, gastos del mes, resúmenes próximos y deuda pendiente.',
        'Dashboard: balance, monthly spending, upcoming statements and outstanding debt.',
      ),
      shot(
        'personal-finance/02-cash-flow-and-categories.png',
        'Flujo de caja mensual (ingresos vs. gastos) y gastos por categoría.',
        'Monthly cash flow (income vs. spending) and spending by category.',
      ),
      shot(
        'personal-finance/03-credit-card-flow.png',
        'Compras con crédito por categoría y flujo mensual de la tarjeta.',
        'Credit purchases by category and monthly card flow.',
      ),
      shot(
        'personal-finance/04-accounts-and-activity.png',
        'Cuentas bancarias, compras en cuotas pendientes y actividad reciente.',
        'Bank accounts, pending installment purchases and recent activity.',
      ),
      shot(
        'personal-finance/05-new-transaction.png',
        'Registro de una transacción.',
        'Recording a transaction.',
      ),
      shot(
        'personal-finance/06-bank-discounts.png',
        'Descuentos bancarios organizados por día de la semana.',
        'Bank discounts organized by weekday.',
      ),
    ],
  },

  'hotel-microservices': {
    diagrams: [
      {
        image: asset('hotel-microservices/diagrams/architecture.svg'),
        label: { es: 'Arquitectura', en: 'Architecture' },
        caption: {
          es: 'API Gateway y Eureka al frente de tres microservicios con base de datos propia (MySQL, PostgreSQL y MongoDB), RabbitMQ entre gestión y reservas, y telemetría con OpenTelemetry.',
          en: 'API Gateway and Eureka in front of three microservices, each with its own database (MySQL, PostgreSQL and MongoDB), RabbitMQ between management and bookings, and OpenTelemetry telemetry.',
        },
      },
    ],
  },
};

export function getProjectMedia(slug: string): ProjectMedia {
  return media[slug] ?? {};
}
