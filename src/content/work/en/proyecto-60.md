---
title: Proyecto 60 · Security operations platform
summary: PWA that digitizes and streamlines the daily work of private-security guards and supervisors, with GPS patrols, incidents and a panic button. In production.
role: Full-Stack Developer (internship at Sicura S.R.L.)
date: 2026-09-01
endDate: 2026-12-01
context: Sicura S.R.L. · Internship · MVP in production with 4 pilot users
tags: [React, TypeScript, Supabase, PostgreSQL, Cloudflare]
order: 2
featured: true
---

## The problem

Sicura, a private-security company, ran most of its field operations on paper and office tools: patrol logs, incident reports, attendance and contractor checks. Supervisors had no real-time view of what was happening at each site. My task was to build, in the first three months, a functional MVP with the most frequent and highest-priority features. The goal was to test it in real conditions and decide whether a full product was worth the investment.

I was the only developer, guided by the company's founder and partner (a systems engineer) as technical lead. He reviewed my pull requests and helped with the analysis.

## Architecture decisions

Before writing code, I **evaluated the alternatives** and presented them with their costs, always prioritizing free-tier and open-source options. I documented everything in a living **architecture document**, with C4 model diagrams (system context and containers).

## What I built

- **Authentication** with Google or email and password, and **authorization for three roles** to start with: guard, supervisor and administrator.
- **Guards**: GPS-tracked patrols with their route, incident reports with a photo and a priority (immutable once saved, and they notify the supervisor), a **panic button** that alerts the supervisor and opens a call to emergency services, and contractor document checks at the gate.
- **Supervisors**: shift assignment, attendance through session logs with time and location, patrol and incident review on maps, and supplier and site management.
- **Administrators**: everything above company-wide, plus sites and user accounts.
- **Real-time notifications**, a **responsive UI** for phones, tablets and desktops, **light and dark themes** for day and night shifts, and **English/Spanish** support from day one.

## Security first

The platform handles sensitive data (locations, photos, incidents and third-party documents). The UI only hides what a role should not see; the backend and the database decide what each user can actually do.

- **Access**: there is no self sign-up; only users created by an administrator can log in.
- **Backend**: every request is authenticated and checked for origin. Files are stored privately.
- **Database**: **Row Level Security** limits each user to their own data. For example, a supervisor cannot see records from a site they are not in charge of. Incidents, reports and panic alerts are **immutable**, and sensitive admin actions (role or password changes) are **audited**.

## Process

- **Scrumban** on a Jira board, with every card written as a user story, plus **weekly demos** to the company's partners to validate progress and reprioritize.
- I integrated a harness that implements a **Spec-Driven Development** workflow around Claude Code: custom skills, persistent context across sessions, and Jira integration through MCP to read user stories and update their status.

## Outcome

The MVP is **in production with 4 pilot users** for now, who are finding bugs and improvements before a wider rollout. It replaced paper-based tasks and gave the company capabilities it did not have before, such as real-time incident alerts, patrol routes and location-stamped attendance.

*The repository is private. Some screenshots contain personal and client data, which is blurred.*
