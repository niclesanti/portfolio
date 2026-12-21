---
title: Proyecto 60 · Security operations platform
summary: PWA that digitizes the daily work of private-security guards and supervisors, with GPS patrols, incidents and a panic button. In production with pilot users.
role: Sole developer (internship at Sicura S.R.L.)
date: 2026-09-01
endDate: 2026-12-01
context: Sicura S.R.L. · Internship · MVP in production with 4 pilot users
tags: [React, TypeScript, Supabase, PostgreSQL, Row Level Security, PWA, Cloudflare]
order: 2
featured: true
---

## The problem

Sicura, a private-security company, ran most of its field operations on paper: patrol logs, incident reports, attendance and contractor checks. Supervisors had no real-time view of what was happening at each site. My task was to build, in three months, a functional MVP with the most frequent and highest-priority features. The goal was to test it in real conditions and decide whether a full product was worth the investment.

I was the only developer, guided by the company's founder as technical lead. He reviewed my pull requests and helped with the analysis.

## Architecture decisions

Before writing code, I evaluated the alternatives and presented them with their costs, always prioritizing free-tier and open-source options:

- **Client**: native or cross-platform mobile (React Native, Flutter) versus a web app. We chose an **installable PWA** (React, TypeScript, Tailwind CSS and PrimeReact), which can later become a native app with Capacitor if needed.
- **Backend**: a Backend-as-a-Service to ship the MVP faster. I compared **Supabase** and Firebase and recommended Supabase for its relational PostgreSQL database and its pricing model. Custom services can replace it later.
- **Hosting**: Cloudflare Workers & Pages versus Vercel. We chose **Cloudflare**.
- **External services**: maps, geolocation and Google APIs, all free tier or open source.

I documented everything in a living architecture document, with C4 model diagrams (system context and containers).

## What I built

- **Authentication** with Google or email and password, and **authorization for three roles**: guard, supervisor and administrator.
- **Guards**: GPS-tracked patrols with their route, incident reports with a photo and a priority (immutable once saved, and they notify the supervisor), a **panic button** that alerts the supervisor and opens a call to emergency services, and contractor document checks at the gate.
- **Supervisors**: shift assignment, attendance through session logs with time and location, patrol and incident review on maps, and supplier and site management.
- **Administrators**: everything above company-wide, plus sites and user accounts.
- **Real-time notifications**, a **responsive UI** for phones, tablets and desktops, **light and dark themes** for day and night shifts, and **English/Spanish** support from day one.

## Security first

The platform handles sensitive data (locations, photos, incidents and third-party documents), so I never trusted the client. The UI only hides what a role should not see; the backend and the database decide what each user can actually do.

- **Access**: there is no self sign-up; only users created by an administrator can log in. Disabling a user revokes access immediately, even with an open session. Logging out clears every trace of the previous user, because guards share devices.
- **Backend**: every request is authenticated and checked for origin. Files are stored privately, and secrets never reach the browser.
- **Database**: **Row Level Security** limits each user to their own data. For example, a supervisor cannot see the incidents of guards outside their team. Incidents, reports and panic alerts are **immutable**, and sensitive admin actions (role or password changes) are **audited**.
- **Pentest**: once development was advanced, I reviewed the code and simulated attacks in a local environment. Several controls held up (a guard could not escalate to admin), and I fixed the issues I found, including a session-hijacking risk.

## Process

- **Scrumban** on a Jira board, with every card written as a user story, plus **weekly demos** to the company's partners to validate progress and reprioritize.
- My own **Spec-Driven Development harness** around Claude Code: custom skills, persistent context across sessions, and Jira integration through MCP to read user stories and update their status.

## Outcome

The MVP is **in production with 4 pilot users**, who are finding bugs and improvements before a wider rollout. It replaced paper-based tasks and gave the company capabilities it did not have before, such as real-time incident alerts, patrol routes and location-stamped attendance.

*The repository is private. Personal and client data are blurred in the screenshots.*
