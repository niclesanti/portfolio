---
title: Gestión del ciclo de vida de activos neumáticos
summary: Plataforma web que traza cada neumático de una flota logística, de la compra a la baja. Monolito modular en Spring Boot con seguridad en tres capas.
role: Responsable de arquitectura, seguridad y DevOps · Desarrollador full stack
date: 2026-08-01
context: Proyecto real para un cliente · Proyecto Final de Carrera (UTN FRSF) · Equipo de 2 · Evolucionando a SaaS
tags: [Java 21, Spring Boot, Spring Modulith, PostgreSQL, Flyway, Docker, GitHub Actions, React, TypeScript]
repo: https://github.com/niclesanti/gestion-activos-neumaticos/tree/develop
order: 1
featured: true
---

## El problema

Los neumáticos son uno de los mayores costos operativos de una empresa de transporte. Aun así, el sector de tráfico de nuestro cliente, una empresa de logística, los controlaba en papel, y nadie podía responder con certeza dónde estaba un neumático, en qué estado se encontraba o qué le había pasado. La plataforma convierte cada neumático en un activo con historia propia: la compra, el montaje en una posición de la unidad, el desmontaje, el almacenamiento y los envíos a reparación o recapado quedan registrados como eventos trazables.

Empezó como un proyecto para un cliente y también es nuestro Proyecto Final de Carrera. Hoy lo estamos llevando a un SaaS que puedan usar más empresas.

## Mi rol

Somos un equipo de dos. Estuve a cargo al 100% de:

- **Análisis del dominio**: entrevistas con el cliente y análisis de los flujos de información.
- **Arquitectura y modelo de datos**: límites entre módulos, comunicación entre ellos y diseño de la base de datos.
- **Seguridad** en la interfaz, la API y la base de datos.
- **Infraestructura y DevOps**: configuración inicial, Docker, CI, migraciones, observabilidad y versionado automático. Ahora lidero el despliegue en la nube y el pipeline de CD.

Además, escribí historias de usuario con el equipo e implementé funcionalidades en todos los módulos.

## Arquitectura: un monolito modular, a propósito

Elegimos un **monolito modular con Spring Modulith** en lugar de microservicios. La concurrencia esperada es baja, y un único desplegable mantiene simples la latencia, el debugging, la observabilidad y el mantenimiento. Aun así, los módulos están separados de forma estricta para que el sistema pueda evolucionar:

- **8 módulos de negocio** (neumáticos, unidades de transporte, almacenamiento, reparación, trazabilidad, proveedores, conductores y usuarios). Cada uno expone solo una API pública explícita (`@NamedInterface`), y Spring Modulith verifica esos límites.
- **Un schema de PostgreSQL por módulo**, sin claves foráneas entre schemas, para que los datos de un módulo puedan migrar con él.
- **Llamadas sincrónicas** a través de las APIs de los módulos y **eventos de dominio asincrónicos** para los efectos secundarios. Por ejemplo, la compra de un neumático publica un evento que registra el módulo de trazabilidad.

Si un módulo se vuelve un cuello de botella, se puede extraer como microservicio y escalar horizontalmente: su API pasa a ser una API REST y sus eventos van a un broker de mensajería.

## Desafíos

- **Cerrar los huecos de los flujos de negocio** antes de programar. Iteramos los flujos de información en equipo, usando IA como interlocutor, hasta que no quedó ningún caso sin definir.
- **Límites y comunicación entre módulos**: decidir qué debía ser sincrónico y qué podía ser eventual. Implementar la trazabilidad mediante eventos era nuevo para nosotros, y lo resolvimos investigando la publicación de eventos y los listeners transaccionales.
- **Un modelo de datos eficiente**: algunas asociaciones funcionaban, pero no eran la mejor solución. Las revisamos e incorporamos patrones de diseño, como un *Type Object* para las configuraciones de ejes de las unidades y una *Factory* que genera las posiciones de neumáticos de cada unidad. El historial usa herencia de tabla única, así que toda la línea de tiempo de un neumático se lee con un solo recorrido de índice.

## Seguridad en tres capas

- **Autenticación**: JWT con hash de contraseñas Argon2id, límite de intentos de login y revocación de tokens al cerrar sesión.
- **Autorización**: tres roles (Administrador, Editor y Lector) aplicados en la interfaz, en cada endpoint (`@PreAuthorize` con jerarquía de roles, leyendo los roles desde la base en cada request) y en **PostgreSQL**, mediante roles de mínimo privilegio y **Row Level Security**. La aplicación no se conecta como superusuario, y las migraciones corren en un job separado.
- **Hardening**: revisión contra el OWASP Top 10, con headers de seguridad y Content Security Policy.
- **Auditoría**: quién creó, modificó o dio de baja cada entidad, y cuándo.

## Calidad de ingeniería

- **~750 tests automatizados** (JUnit 5, Mockito y Testcontainers contra un PostgreSQL real), con un **mínimo de 85% de cobertura de ramas** que JaCoCo exige en el CI.
- **34 endpoints REST** documentados con OpenAPI y **24 migraciones Flyway** versionadas.
- **CI con GitHub Actions** (verificación del backend; lint, chequeo de tipos, build y auditoría de dependencias del frontend), **release-please** para el versionado semántico y **Dependabot** para actualizar dependencias.
- **Observabilidad**: Spring Boot Actuator, Prometheus, Loki, Grafana Alloy y dashboards en Grafana, con logs estructurados.
- **Docker Compose** para todo el entorno local, con un nginx sin privilegios para servir el frontend.

## Cómo trabajamos con IA

Desarrollamos con **Gentle Shell**, un harness de agentes de código que sigue un flujo de Organic-Driven Development (ODD). Mantiene memoria persistente entre sesiones (Engram) y un índice del código en forma de grafo para navegarlo de forma eficiente. Lee las historias de usuario, actualiza su estado y comenta en **Jira mediante MCP**, y trabaja sobre el repositorio con GitHub CLI. El agente ejecuta dentro de ese proceso; las decisiones de arquitectura, las revisiones y la validación siguen siendo nuestras.

## Estado

El proyecto está en desarrollo activo. Los módulos de arriba ya están implementados, y lo próximo es el despliegue en la nube y el pipeline de CD.
