---
title: Personal Finance Manager
summary: Multi-tenant platform for personal and family finances, in production and used by family and friends. Spring Boot, OAuth2, SSE and business metrics.
role: Full stack developer (personal project)
date: 2025-12-01
endDate: 2026-03-01
context: Personal project · In production on an Oracle Cloud VPS and Vercel · Used by family and friends
tags: [Java 21, Spring Boot, PostgreSQL, OAuth2, SSE, Prometheus, Docker, GitHub Actions, React]
repo: https://github.com/niclesanti/ProyectoGastos
order: 3
featured: false
---

## The problem

Keeping track of household finances across several bank accounts, credit cards and installment purchases usually ends up in spreadsheets that nobody keeps up to date. I built a platform to record and analyze them, shared between the members of a household.

## What it does

- **Shared workspaces (multi-tenant)**: users create workspaces and invite others, with administrator and participant roles.
- **Transactions, bank accounts and credit cards** with configurable billing cycles, **installment tracking** and automatic monthly statements.
- **Dashboards** with KPIs, monthly cash flow and spending by category.

## Backend highlights

- **Spring Boot 3 on Java 21** with a layered architecture, Spring Data JPA, MapStruct and **Flyway** migrations on PostgreSQL. Money calculations use exact decimal arithmetic.
- **Authentication with Google OAuth 2.0 and JWT** through Spring Security.
- **Real-time notifications with Server-Sent Events**: an event-driven, asynchronous design (`@Async`) for card closing dates, due dates and invitations, with persisted read and unread state.
- **Scheduled jobs** that close card statements automatically, and **incrementally updated statistics** that avoid recomputing the whole history.
- **Observability**: business metrics instrumented with Micrometer and exposed through Actuator in Prometheus format, for Grafana dashboards.
- **Testing and delivery**: JUnit 5 and Mockito, Docker, and CI/CD with GitHub Actions.

## Outcome

It runs in production, with the API on an Oracle Cloud VPS and the frontend on Vercel, and family and friends use it every day. The public URL is kept private on purpose.
