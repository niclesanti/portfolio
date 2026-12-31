---
title: Gestión del ciclo de vida de activos neumáticos
summary: Plataforma web que traza el ciclo de vida de los activos neumáticos de una empresa. Monolito modular en Spring Boot con seguridad en tres capas.
role: Responsable de arquitectura, seguridad, DevOps, desarrollo de la API REST, base de datos y frontend · Desarrollador Full-Stack
date: 2026-08-01
context: Proyecto real para un cliente · Proyecto Final de Carrera (UTN FRSF) · Equipo de 2 · Evolucionando a SaaS
tags: [Java 21, Spring Boot, PostgreSQL, React, TypeScript, Tailwind CSS, Flyway, Docker, GitHub Actions]
repo: https://github.com/niclesanti/gestion-activos-neumaticos
order: 1
featured: true
---

## El problema

Los neumáticos son uno de los mayores costos operativos de una empresa de transporte. Aun así, el sector de tráfico de nuestro cliente, una empresa de logística, los controlaba mediante el uso de herramientas de ofimática, y nadie podía responder con certeza dónde estaba un neumático, en qué estado se encontraba o qué le había pasado. La plataforma convierte cada neumático en un activo con historia propia: la compra, el montaje en una posición de la unidad, el desmontaje, el almacenamiento y los envíos a reparación o restauración quedan registrados como eventos trazables e inmutables.

Empezó como un proyecto para un cliente y también es nuestro Proyecto Final de Carrera. Hoy se está pensando la posibilidad de llevarlo a un SaaS que lo pueda usar más de una empresa.

## Mi rol

Somos un equipo de dos. Metodología de trabajo: SCRUMBAN. 
Estuve a cargo al **100%** de:

- **Análisis del dominio**: entrevistas con el cliente, análisis de los flujos de información, validación de requerimientos.
- **Arquitectura y modelo de datos**: límites entre módulos, comunicación entre ellos y diseño de la base de datos.
- **Seguridad** en la interfaz, la API y la base de datos.
- **Infraestructura y DevOps**: configuración inicial, Docker, CI, migraciones, observabilidad y versionado automático. Ahora lidero el despliegue en la nube y el pipeline de CD.
- **Agentes IA y arnés**: implementación de un flujo de trabajo con inteligencia artificial y las diferentes herramientas que integran el arnés.
- **Liderazgo**: líder técnico del equipo, tomando decisiones y haciendo propuestas de diseño y técnicas.

Además, colaboré en el equipo con las siguientes tareas:

- **Requerimientos**: redacción de las historias de usuario.
- **Desarrollo**: implementación del frontend, backend y base de datos.
- **Gestión de proyecto**: planificación y estimación de tiempos, seguimiento de la planificación, cargar y actualizar tarjetas en Jira.

## Arquitectura: un monolito modular, a propósito

Elegimos un **monolito modular con Spring Modulith** en lugar de microservicios. La concurrencia esperada es baja, y un único desplegable mantiene simples la latencia, el debugging, la observabilidad y el mantenimiento. Aun así, los módulos están separados de forma estricta para que el sistema pueda evolucionar:

- **8 módulos de negocio** (neumáticos, unidades de transporte, almacenamiento, reparación, trazabilidad, proveedores, conductores y usuarios). Cada uno expone solo una API pública explícita (`@NamedInterface`), y Spring Modulith verifica esos límites.
- **Un schema de PostgreSQL por módulo**, sin claves foráneas entre schemas, para que los datos de un módulo puedan migrar con él más fácilmente.
- **Comunicación sincrónica** a través de las APIs de los módulos y **comunicación asincrónica** mediante eventos. Por ejemplo, la compra de un neumático publica un evento que registra el módulo de trazabilidad.

Si un módulo se vuelve un cuello de botella, se puede extraer como microservicio y escalar horizontalmente: su API pasa a ser una API REST y sus eventos van a un broker de mensajería.

<!-- architecture-diagrams -->

## Desafíos

- **Cerrar los huecos de los flujos de negocio** antes de programar. Iteramos los flujos de información en equipo, usando IA como interlocutor, hasta cubrir todos los casos encontrados.
- **Límites y comunicación entre módulos**: decidir qué debía ser sincrónico y qué podía ser eventual. Implementar la trazabilidad mediante eventos era nuevo para nosotros, y lo resolvimos investigando la publicación de eventos y los listeners transaccionales.
- **Un modelo de datos eficiente**: algunas asociaciones funcionaban, pero no eran la mejor solución. Las revisamos e incorporamos patrones de diseño. Por ejemplo, usamos un patrón de creación para dar de alta las unidades de transporte, donde cada unidad puede ser de 3 tipos diferentes (tractor, tractor para cargas pesadas o semirremolque) y cada uno tiene una patente, pero una cantidad diferente de neumáticos. 

## Seguridad en tres capas

- **Autenticación**: JWT con hash de contraseñas Argon2id, límite de intentos de login y revocación de tokens al cerrar sesión.
- **Autorización**: tres roles (Administrador, Editor y Lector) aplicados en la interfaz, en cada endpoint (`@PreAuthorize` con jerarquía de roles, leyendo los roles desde la base en cada request) y en **PostgreSQL**, mediante roles de mínimo privilegio y **Row Level Security**. La aplicación no se conecta como superusuario, y las migraciones corren en un job separado.
- **Auditoría**: quién creó, modificó o dio de baja cada entidad, y cuándo.

## Calidad de ingeniería

- **~750 tests automatizados** (JUnit 5, Mockito y Testcontainers contra un PostgreSQL real), con un **mínimo de 85% de cobertura de ramas** que JaCoCo exige en el CI.
- **34 endpoints REST** hasta la fecha, documentados con OpenAPI y **24 migraciones Flyway** versionadas.
- **CI con GitHub Actions** (verificación del backend; lint, chequeo de tipos, build y auditoría de dependencias del frontend), **release-please** para el versionado semántico y **Dependabot** para actualizar dependencias.
- **Observabilidad**: Spring Boot Actuator, Prometheus, Loki, Grafana Alloy y dashboards en Grafana, con logs estructurados.
- **Docker Compose** para todo el entorno local, con un nginx sin privilegios para servir el frontend.

## Cómo trabajamos con IA

Actualmente estamos desarrollando con **Gentle Shell**, una herramienta open source de agentes de código que implementa un flujo **Organic-Driven Development (ODD)**. Esta herramienta además integra en el arnés una memoria persistente entre sesiones (**Engram**). Además integramos un índice del código en forma de grafo para que los agentes lo naveguen de forma eficiente (code-base memory). Lee las historias de usuario, actualiza su estado y comenta en **Jira mediante MCP**, y trabaja sobre el repositorio con GitHub CLI. Las decisiones de arquitectura, las revisiones y la validación siguen siendo nuestras.

## Estado

El proyecto está en desarrollo activo. Los módulos mencionados se encuentran en proceso de implementación, y lo próximo es el despliegue en la nube y el pipeline de CD.
Se está analizando implementar un **MCP** en la plataforma para usarla mediante agentes.
