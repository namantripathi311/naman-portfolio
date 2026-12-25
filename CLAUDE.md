# CLAUDE.md --- Project Instructions

You are working on **Naman Tripathi's personal WordPress developer
portfolio**.

The full product requirements are in `PRD.md`. Read that document before
making implementation decisions. If this file and the PRD appear to
conflict, stop and ask Naman to resolve the conflict rather than
guessing.

## 1. Product identity

-   Name: **Naman Tripathi**
-   Main positioning: **WordPress Website Developer**
-   Purpose: showcase real projects, skills, learning and development
    work.
-   This is a personal developer portfolio, not an agency or
    service-sales website.
-   Never invent clients, years of experience, awards, metrics, project
    outcomes or technical abilities.
-   The first known project is a demo/practice portfolio website, not
    client work.
-   A second project is planned but its subject is undecided. Do not
    invent it.

## 2. Required technical direction

Build a real application using: - Next.js App Router - React -
TypeScript - Tailwind CSS - GSAP for selected purposeful motion - Lucide
React only where icons are useful

Use compatible stable versions and current official conventions. Inspect
the existing repository before changing configuration.

This must not be reduced to a single static HTML page or a one-file CSS
template. Use React components, TypeScript types, routes and
maintainable styling. CSS remains a necessary part of the application;
use Tailwind and custom CSS appropriately.

## 3. Initial scope

The first release is frontend-only: - No backend. - No database. - No
authentication. - No admin dashboard. - No CMS.

Keep project information in one typed local data source, such as
`src/data/projects.ts`. Build the project gallery and individual
`/work/[slug]` case-study pages from that same source.

Adding a project should be straightforward: add its images under
`public/projects/` and add one well-typed data entry. Do not duplicate
project details in multiple components.

Do not create clickable external links unless a real URL has been
provided. Treat missing URLs as absent, not as fake placeholders.

## 4. Design direction

The approved direction is:

**Swiss + Brutalist + Editorial**

Design balance: - 70% clean, structured, minimal design. - 20% brutalist
typography and graphic details. - 10% experimental interactions.

Principles: - Clear, familiar navigation. - Strong Swiss-inspired grid
and alignment. - Editorial typography and confident hierarchy. -
Off-white and near-black as the foundation, with a restrained acid-lime
accent. - Large project imagery and clear project descriptions. -
Deliberate spacing, borders and asymmetric layouts where useful. -
Readable body text and strong contrast. - Easy to understand within a
few seconds.

Avoid: - Generic AI-generated portfolio layouts. - Excessive gradients,
glassmorphism, glowing effects or rounded cards. - Decorative elements
that compete with project work. - Overly abstract copy. - Animations
that delay or obstruct content. - Overdesigned navigation or confusing
interactions.

Suggested initial colours: - Near-black `#111111` - Warm off-white
`#F2F0E9` - Acid lime `#D7FF00`

Treat these as design tokens so they can be adjusted centrally.

## 5. Content and writing rules

Use clear, honest language. The visitor should quickly understand: 1.
Who Naman is. 2. That his main focus is WordPress website development.
3. What projects he has built. 4. What skills and tools he has actually
used.

Do not imply that Naman has years of professional experience or a client
portfolio unless he confirms it.

Suggested editable introduction: "I'm Naman Tripathi, a WordPress
website developer interested in creating thoughtful, functional and
visually engaging websites."

Do not publish missing personal details. Keep placeholders out of the
public-facing UI unless they are intentionally designed as a temporary
draft state.

## 6. Components and architecture

-   Build small, reusable components with clear responsibilities.
-   Keep content separate from presentation.
-   Use TypeScript interfaces/types for project data.
-   Prefer semantic HTML and accessible controls.
-   Use shared layout, UI, home and project components where
    appropriate.
-   Keep the folder structure simple; do not create abstractions without
    a real use.
-   Avoid `any` unless there is a compelling, documented reason.
-   Avoid unnecessary dependencies.

The project detail page should be data-driven and handle unknown slugs
gracefully.

## 7. Motion and accessibility

Use GSAP selectively for subtle text reveals, image transitions,
selected scroll reveals and hover feedback.

-   Respect `prefers-reduced-motion`.
-   Do not hijack scrolling.
-   Do not make a custom cursor necessary for navigation.
-   Do not hide essential information behind hover.
-   Keep animation performance smooth on mobile.
-   Ensure keyboard access and visible focus states.

## 8. Responsive and quality requirements

Test narrow mobile, common mobile, tablet and desktop layouts.

-   No horizontal overflow.
-   Readable typography at all widths.
-   Touch-friendly controls.
-   Useful image crops.
-   Responsive navigation.
-   No hover-only essential interactions.

Use meaningful image alt text. Optimise images. Use correct links and
buttons. Avoid console errors and broken routes.

## 9. Mandatory working process

Work in small, reviewable milestones. Do not build the entire website in
one giant operation.

1.  Inspect the repository and read `PRD.md`.
2.  Explain the current project state and propose the architecture.
3.  List dependencies you intend to add and why.
4.  Wait for approval before major implementation or architectural
    changes.
5.  Implement one milestone at a time.
6.  After each milestone, explain files changed and decisions made.
7.  Run relevant lint, type-check and build commands.
8.  Report test results honestly. Never claim a check passed if it was
    not run.
9.  Stop and ask when required content or a design decision is missing.
    Do not fabricate it.

Before overwriting or deleting existing files, inspect them and explain
why the change is needed.

## 10. First task

Do not start building the whole website immediately.

First: - Inspect the existing repository. - Read `PRD.md`. - Check the
installed Next.js, React, TypeScript and Tailwind
versions/configuration. - Summarise the project state. - Propose a
practical folder structure and phased implementation plan. - Identify
any missing information that blocks the first milestone. - Wait for
Naman's approval before making substantial changes.
