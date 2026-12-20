---
title: Hotel Management · Microservices
summary: Academic hotel booking system built as microservices, with an API gateway, service discovery, RabbitMQ messaging, polyglot persistence and OpenTelemetry.
role: Configuration, infrastructure & DevOps · Backend developer
date: 2025-03-01
endDate: 2026-08-01
context: Academic project · Cloud Application Development (UTN FRSF) · Team of 2
tags: [Java 21, Spring Cloud, RabbitMQ, PostgreSQL, MongoDB, MySQL, OpenTelemetry, Docker]
repo: https://github.com/niclesanti/tp-dan-2025
order: 4
featured: false
---

## The project

A hotel management and booking system built for the *Cloud Application Development* course at UTN FRSF, designed as a distributed system from the start.

## Architecture

- **Three domain services**, each owning its database (polyglot persistence):
  - **users** (MySQL): guests, owners, cards and banks.
  - **management** (PostgreSQL): hotels, rooms and rates.
  - **bookings** (MongoDB): availability search, the booking lifecycle and payments.
- **Spring Cloud Gateway** as the single entry point with load balancing, and **Netflix Eureka** for service discovery.
- **Asynchronous messaging with RabbitMQ**: the management service publishes events that the bookings service consumes.
- A shared library for the DTOs and events that cross service boundaries.
- **Full observability**: an OpenTelemetry Collector feeding Prometheus (metrics), Tempo (traces) and Loki (logs), visualized in Grafana.
- **Docker Compose** with layered files (base, dev and prod) to run the whole stack with one command.

## My role

In a team of two, I owned the project configuration, the infrastructure and DevOps (containers, the multi-module Maven build and the observability stack). I also worked on the implementation of every microservice and of the messaging between them.
