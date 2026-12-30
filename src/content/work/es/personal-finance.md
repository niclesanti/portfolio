---
title: Gestor de finanzas personales
summary: Plataforma multi-tenant de finanzas personales, en producción y usada por familiares y amigos.
role: Desarrollador Full-Stack (proyecto personal)
date: 2025-12-01
endDate: 2026-03-01
context: Proyecto personal · En producción en un VPS de Oracle Cloud y Vercel · Usado por familiares y amigos
tags: [Java 21, Spring Boot, PostgreSQL, React, SSE, Prometheus, Docker, GitHub Actions]
repo: https://github.com/niclesanti/ProyectoGastos
order: 3
featured: false
---

## El problema

Llevar las finanzas de una casa con varias cuentas bancarias, tarjetas de crédito y compras en cuotas suele terminar en planillas que nadie mantiene al día. Construí una plataforma para registrarlas y analizarlas. Se usa en el entorno familiar y amigos para llevar sus finanzas personales.

## Qué hace

- **Espacios de trabajo compartidos (multi-tenant)**: los usuarios crean espacios e invitan a otros, con roles de administrador y participante.
- **Transacciones, cuentas bancarias y tarjetas de crédito** con ciclos de facturación configurables, **seguimiento de compras en cuotas** y resúmenes mensuales automáticos.
- **Dashboards** con KPIs, flujo de caja mensual y gastos por categoría.

## Lo destacado del backend

- **Spring Boot 3 sobre Java 21**, con arquitectura en capas, Spring Data JPA y migraciones **Flyway** sobre PostgreSQL.
- **Autenticación con Google OAuth 2.0 y JWT** mediante Spring Security.
- **Notificaciones en tiempo real con Server-Sent Events**: un diseño asincrónico y orientado a eventos (`@Async`) para cierres de tarjeta, vencimientos e invitaciones, con estado de leído y no leído persistido.
- **Tareas programadas** que cierran automáticamente los resúmenes de tarjeta.
- **Observabilidad**: métricas de negocio instrumentadas con Micrometer y expuestas por Actuator en formato Prometheus, para dashboards en Grafana.
- **Testing y entrega**: JUnit 5 y Mockito, Docker, y CI/CD con GitHub Actions.

## Resultado

Está en producción, con la API en un VPS de Oracle Cloud y el frontend en Vercel, y lo usan a diario familiares y amigos. Consultar por la URL pública, se mantiene privada.
