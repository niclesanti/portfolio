---
title: Gestión hotelera · Microservicios
summary: Sistema académico de reservas hoteleras basado en microservicios, con API gateway, service discovery, RabbitMQ, persistencia políglota y OpenTelemetry.
role: Configuración, infraestructura y DevOps · Desarrollador backend
date: 2025-03-01
endDate: 2026-08-01
context: Proyecto académico · Desarrollo de Aplicaciones en la Nube (UTN FRSF) · Equipo de 2
tags: [Java 21, Spring Cloud, RabbitMQ, PostgreSQL, MongoDB, MySQL, OpenTelemetry, Docker]
repo: https://github.com/niclesanti/tp-dan-2025
order: 4
featured: false
---

## El proyecto

Un sistema de gestión y reservas hoteleras desarrollado para la materia *Desarrollo de Aplicaciones en la Nube* de la UTN FRSF, diseñado como sistema distribuido desde el inicio.

## Arquitectura

- **Tres servicios de dominio**, cada uno con su propia base de datos (persistencia políglota):
  - **usuarios** (MySQL): huéspedes, propietarios, tarjetas y bancos.
  - **gestión** (PostgreSQL): hoteles, habitaciones y tarifas.
  - **reservas** (MongoDB): búsqueda de disponibilidad, ciclo de vida de las reservas y pagos.
- **Spring Cloud Gateway** como único punto de entrada con balanceo de carga, y **Netflix Eureka** para el service discovery.
- **Mensajería asincrónica con RabbitMQ**: el servicio de gestión publica eventos que consume el de reservas.
- Una librería compartida para los DTOs y eventos que cruzan los límites entre servicios.
- **Observabilidad completa**: un OpenTelemetry Collector que alimenta Prometheus (métricas), Tempo (trazas) y Loki (logs), visualizados en Grafana.
- **Docker Compose** con archivos por capas (base, dev y prod) para levantar todo el stack con un solo comando.

## Mi rol

En un equipo de dos, estuve a cargo de la configuración del proyecto, la infraestructura y DevOps (contenedores, el build multi-módulo de Maven y el stack de observabilidad). También participé en la implementación de todos los microservicios y de la mensajería entre ellos.
