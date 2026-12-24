---
title: Proyecto 60 · Plataforma de operaciones de seguridad
summary: PWA que digitaliza y optimiza el trabajo diario de vigiladores y supervisores de seguridad privada, con rondas GPS, incidentes y botón de pánico. En producción.
role: Desarrollador Full-Stack (pasantía en Sicura S.R.L.)
date: 2026-09-01
endDate: 2026-12-01
context: Sicura S.R.L. · Pasantía · MVP en producción con 4 usuarios piloto
tags: [React, TypeScript, Supabase, PostgreSQL, Cloudflare]
order: 2
featured: true
---

## El problema

Sicura, una empresa de seguridad privada, llevaba la mayor parte de su operación en papel y herramientas de ofimática: registro de rondas, reportes de incidentes, presentismo y control de contratistas. Los supervisores no tenían una vista en tiempo real de lo que pasaba en cada objetivo. Mi tarea fue construir, en los primeros tres meses, un MVP funcional con las funcionalidades más frecuentes y prioritarias. El objetivo era probarlo en un entorno real y decidir si se justificaba invertir en el producto completo.

Fui el único desarrollador, guiado por el fundador/socio de la empresa como líder técnico (Ing. en Sistemas). Él revisaba mis pull requests y colaboraba en el análisis.

## Decisiones de arquitectura

Antes de programar, **evalué las alternativas** y las presenté con sus costos, priorizando siempre las opciones gratuitas y open source. Documenté todo en un **documento de arquitectura** vivo, con diagramas del modelo C4 (contexto del sistema y contenedores).

## Qué construí

- **Autenticación** con Google o con email y contraseña, y **autorización para tres roles** inicialmente: vigilador, supervisor y administrador.
- **Vigiladores**: rondas con seguimiento GPS y su recorrido; reporte de incidentes con foto y prioridad (inmutable una vez guardado, con notificación al supervisor); un **botón de pánico** que alerta al supervisor y abre una llamada a emergencias; y control de la documentación de contratistas en el acceso.
- **Supervisores**: asignación de turnos, presentismo mediante registro de sesiones con hora y ubicación, revisión de rondas e incidentes en mapas, y gestión de proveedores y objetivos.
- **Administradores**: todo lo anterior a nivel empresa, más la gestión de objetivos y usuarios.
- **Notificaciones en tiempo real**, **interfaz responsive** para celulares, tablets y computadoras, **tema claro y oscuro** para turnos de día y de noche, y soporte **español/inglés** desde el primer día.

## Seguridad primero

La plataforma maneja datos sensibles (ubicaciones, fotos, incidentes y documentación de terceros). La interfaz solo oculta lo que un rol no debe ver; quien decide qué puede hacer cada usuario es el backend y la base de datos.

- **Acceso**: no hay registro libre; solo entran los usuarios que dio de alta un administrador.
- **Backend**: cada request se autentica y se verifica su origen. Los archivos se guardan de forma privada.
- **Base de datos**: **Row Level Security** limita a cada usuario a sus propios datos. Por ejemplo, un supervisor no puede ver registros que corresponden a un objetivo en el cual no está a cargo. Los incidentes, las actas y las alertas de pánico son **inmutables**, y las acciones sensibles de administradores (cambios de rol o de contraseña) quedan **auditadas**.

## Proceso

- **Scrumban** sobre un tablero de Jira, con cada tarjeta escrita como historia de usuario, y **demos semanales** a los socios de la empresa para validar los avances y repriorizar.
- Integré un arnés que implementa un flujo de **Spec-Driven Development** sobre Claude Code: skills propias, contexto persistente entre sesiones e integración con Jira por MCP para leer las historias de usuario y actualizar su estado.

## Resultado

El MVP está **en producción con 4 usuarios piloto** de momento, que encuentran errores y oportunidades de mejora antes de ampliar su uso. Reemplazó tareas en papel y le dio a la empresa capacidades que antes no tenía, como alertas de incidentes en tiempo real, recorridos de rondas y presentismo con ubicación.

*El repositorio es privado. En las capturas, algunos son datos personales y de clientes que están difuminados.*
