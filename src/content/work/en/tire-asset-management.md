---
title: Tire Asset Lifecycle Management
summary: Web platform that traces the full lifecycle of a company's tire assets. A Spring Boot modular monolith with security across its three layers.
role: In charge of architecture, security, DevOps, REST API, database and frontend development · Full-Stack Developer
date: 2026-08-01
context: Real client project · Final degree project (UTN FRSF) · Team of 2 · Evolving into a SaaS
tags: [Java 21, Spring Boot, PostgreSQL, React, TypeScript, Tailwind CSS, Flyway, Docker, GitHub Actions]
repo: https://github.com/niclesanti/gestion-activos-neumaticos
order: 1
featured: true
---

## The problem

Tires are one of the largest operating costs of a transport company, yet the traffic department of our client (a logistics company) tracked them with office tools (spreadsheets and documents). Nobody could reliably answer where a tire was, what state it was in or what had happened to it. The platform turns each tire into an asset with its own history: purchase, mounting on a vehicle position, removal, storage and trips to repair or retreading are all recorded as traceable, immutable events.

It started as a project for one client and is also our final degree project. We are now exploring turning it into a SaaS that more than one company can use.

## My role

We are a team of two, working with Scrumban.
I was **100%** responsible for:

- **Domain analysis**: client interviews, information-flow analysis and requirements validation.
- **Architecture and data model**: module boundaries, inter-module communication and the database design.
- **Security** across the UI, the API and the database.
- **Infrastructure and DevOps**: project setup, Docker, CI, migrations, observability and automated versioning. I am now leading the cloud deployment and the CD pipeline.
- **AI agents and harness**: setting up an AI-assisted workflow and the tools that make up the harness.
- **Leadership**: technical lead of the team, making decisions and proposing design and technical approaches.

I also contributed to the team with:

- **Requirements**: writing the user stories.
- **Development**: implementing the frontend, the backend and the database.
- **Project management**: planning and estimating, tracking the plan, and creating and updating cards in Jira.

## Architecture: a modular monolith, on purpose

We chose a **modular monolith with Spring Modulith** instead of microservices. Expected concurrency is small, and a single deployable keeps latency, debugging, observability and maintenance simple. Modules are still strictly separated, so the system can evolve:

- **8 business modules** (tires, transport units, storage, repairs, traceability, suppliers, drivers, users), each exposing only an explicit public API (`@NamedInterface`). Spring Modulith verifies those boundaries.
- **One PostgreSQL schema per module**, with no cross-schema foreign keys, so a module's data can move with it more easily.
- **Synchronous communication** through module APIs and **asynchronous communication** through events. For example, buying a tire publishes an event that the traceability module records.

If a module becomes a bottleneck, it can be extracted into its own microservice and scaled horizontally. Its API becomes a REST API and its events go to a message broker.

<!-- architecture-diagrams -->

## Hard problems

- **Closing the gaps in the business flows** before writing code. We iterated on the information flows as a team, using AI as a sparring partner, until every case we found was covered.
- **Module boundaries and communication**: deciding what must be synchronous and what can be eventual. Implementing traceability through events was new to us, and we solved it by studying event publication and transactional listeners.
- **An efficient data model**: some associations worked but were not the best solution. We reviewed them and introduced design patterns. For example, we used a creational pattern to register transport units: each unit can be one of three types (tractor, heavy-duty tractor or semi-trailer), and each has a license plate but a different number of tires.

## Security on three layers

- **Authentication**: JWT with Argon2id password hashing, login rate limiting and token revocation on logout.
- **Authorization**: three roles (Administrator, Editor, Reader) enforced in the UI, on every endpoint (`@PreAuthorize` with a role hierarchy, roles read from the database on each request) and in **PostgreSQL** through least-privilege roles and **Row Level Security**. The app does not connect as a superuser, and migrations run as a separate job.
- **Auditing**: who created, changed or deactivated each entity, and when.

## Engineering quality

- **~750 automated tests** (JUnit 5, Mockito, and Testcontainers against a real PostgreSQL), with a **minimum of 85% branch coverage** enforced by JaCoCo in CI.
- **34 REST endpoints** so far, documented with OpenAPI, and **24 versioned Flyway migrations**.
- **CI with GitHub Actions** (backend verification, frontend lint, type-check, build and dependency audit), **release-please** for semantic versioning and **Dependabot** for dependency updates.
- **Observability**: Spring Boot Actuator, Prometheus, Loki, Grafana Alloy and Grafana dashboards, with structured logs.
- **Docker Compose** for the full local environment, plus an unprivileged nginx serving the frontend.

## How we work with AI

We currently develop with **Gentle Shell**, an open-source coding-agent tool that implements an **Organic-Driven Development (ODD)** workflow. It also adds persistent memory across sessions to the harness (**Engram**). On top of that, we added a graph index of the codebase so the agents can navigate it efficiently (codebase memory). It reads user stories, updates their status and comments in **Jira through MCP**, and works with the repository through the GitHub CLI. Architecture decisions, reviews and validation stay with us.

## Status

The project is in active development. The modules above are being implemented, and the cloud deployment and CD pipeline are next.
We are also evaluating an **MCP** server for the platform so it can be used through agents.
