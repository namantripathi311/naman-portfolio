# Product Requirements Document (PRD)

## Naman Tripathi --- Personal WordPress Developer Portfolio

**Document status:** Initial project brief\
**Product type:** Personal developer portfolio\
**Primary focus:** WordPress website development\
**Design direction:** Swiss + Brutalist + Editorial\
**Initial release:** Frontend-only

------------------------------------------------------------------------

## 1. Product overview

Build a distinctive, professional, easy-to-understand personal portfolio
for **Naman Tripathi**.

The portfolio should present Naman primarily as a **WordPress website
developer**. Its main purpose is to showcase practical work,
website-building skills, design decisions and learning progress. It is
not an agency website and should not position Naman primarily as a
service-selling freelancer.

The website should feel carefully art-directed and professionally built,
while remaining clear and approachable to visitors.

## 2. Goals

1.  Make it immediately clear who Naman is and that his main focus is
    WordPress website development.
2.  Showcase completed website projects with strong previews and useful
    explanations.
3.  Give every project its own detailed case-study page.
4.  Make it easy to add projects in the future without redesigning the
    website.
5.  Present skills honestly, without inventing experience, clients,
    awards or results.
6.  Provide an excellent responsive experience on mobile, tablet and
    desktop.
7.  Keep the codebase organised and maintainable so it can grow over
    time.

## 3. Audience

The expected visitors may include: - People who want to understand
Naman's website development abilities. - Other developers and
designers. - Potential collaborators. - Teachers, peers or people
reviewing his work.

Visitors should quickly understand the website and find the projects
without needing to learn an unusual interface.

## 4. Positioning and content

### Name

**Naman Tripathi**

Use the real name as the primary identity. Do not invent a company name,
agency identity or fictional brand.

### Primary professional focus

**WordPress Website Developer**

Relevant areas may include WordPress, Elementor, responsive layouts,
website customisation, CSS and website interactions. Only display a
skill as established expertise when Naman confirms it. Use honest
wording for skills still being learned.

### Suggested introductory copy

> I'm Naman Tripathi, a WordPress website developer interested in
> creating thoughtful, functional and visually engaging websites.

This is draft copy. Keep it editable and do not add unverified claims
such as years of experience, client counts or business results.

### Tone

-   Clear
-   Confident but not boastful
-   Curious and thoughtful
-   Professional and human
-   Easy to understand

Avoid exaggerated marketing language and generic AI-sounding phrases.

## 5. Visual direction

### Chosen direction

**Swiss + Brutalist + Editorial**

Use the following balance: - 70% clean, structured and minimal design. -
20% brutalist typography and graphic details. - 10% experimental
interactions.

The site should be visually distinctive without becoming confusing or
difficult to navigate.

### Design principles

-   Strong Swiss-inspired grid and alignment.
-   Editorial typography and clear hierarchy.
-   Large, confident headlines used selectively.
-   Asymmetric layouts where they improve the composition.
-   Visible rules, borders and deliberate spacing.
-   Project imagery should be prominent.
-   Simple, familiar navigation.
-   Readable body text and accessible contrast.
-   Avoid excessive cards, rounded UI, gradients and decorative effects.
-   Avoid generic AI-generated portfolio patterns.

### Initial palette proposal

-   Near-black: `#111111`
-   Warm off-white: `#F2F0E9`
-   Acid-lime accent: `#D7FF00`
-   Muted grey for secondary text and rules, chosen to preserve
    contrast.

Use the accent sparingly. The palette can be refined during the
design-system phase, but do not introduce many unrelated colours.

### Typography

Choose a distinctive, readable sans-serif for display and body text,
paired with a restrained monospace face for metadata and labels. Use a
reliable font-loading approach such as `next/font`. Check licensing and
loading performance. Do not use too many typefaces.

## 6. User experience and navigation

Navigation should be immediately understandable. Suggested links: -
Home - Work - About - Skills - Contact

Use a compact, responsive mobile navigation. Do not hide essential
navigation behind unusual interactions.

Primary visitor journey: 1. Understand who Naman is and his WordPress
focus. 2. See selected projects. 3. Open a project to understand the
process and implementation. 4. Learn about skills and background. 5.
Find contact or social links.

## 7. Pages and sections

### 7.1 Home page

Include: - Clear name and WordPress developer positioning. - A concise
introduction. - A prominent link to selected work. - A small amount of
supporting visual detail. - A preview of selected projects. - Links to
About and Contact.

The hero must communicate the purpose of the portfolio immediately. Do
not make visitors decode abstract copy.

### 7.2 Selected Work / Projects

Include: - Project title. - Project category/type. - Strong project
thumbnail or screenshot. - Short summary. - Technologies actually
used. - Project status where relevant. - Link to the internal case-study
page. - External live-site link only when a valid URL is supplied.

Use a considered editorial grid rather than forcing every project into
identical generic cards. The layout must remain easy to scan.

### 7.3 Project case-study page

Every project must have its own route, for example `/work/[slug]`.

Suggested case-study content: - Project title and category. - Project
status. - Hero image or website screenshot. - Short overview. - Project
goals or brief. - Naman's role and contribution. - Design and
development process. - Tools and technologies used. - Selected
screenshots or visual details. - Challenges and solutions, when
supplied. - What was learned. - Live website link, if available. -
Previous/next project navigation, if useful.

Do not fabricate project briefs, challenges, outcomes or metrics. If
information is missing, use an editable placeholder in the data and do
not display empty sections to visitors.

### 7.4 About page or section

Explain Naman's interest in WordPress development and his learning
journey. Keep it authentic and concise. Do not make age the main selling
point and do not invent professional history.

### 7.5 Skills / Expertise

Present confirmed skills in clear groups, such as: - WordPress -
Elementor - HTML - CSS - JavaScript - Other tools or technologies after
Naman confirms them

Do not assign arbitrary percentage proficiency bars. Avoid listing
technologies Naman has not used as existing skills.

### 7.6 Contact

Use simple contact and social links once Naman supplies them. A mailto
link is sufficient for the initial frontend release. A database-backed
contact form is not required.

## 8. Project data and future project additions

The project showcase must be data-driven.

For the first release, store project content in a central typed local
data file, such as: - `src/data/projects.ts`

Create a reusable project type/interface and a project data structure.
Each project should support fields such as: - `slug` - `title` -
`category` - `summary` - `description` or case-study content -
`coverImage` - `gallery` - `technologies` - `status` - `featured` -
`liveUrl` (optional) - `sourceUrl` (optional) - `year` (optional) -
`role` (optional)

Use sensible optional fields and validate data before rendering external
links. Do not render an empty or invalid link as clickable.

Adding a project should normally require: 1. Adding its images to an
organised folder under `public/projects/`. 2. Adding one project entry
to the central data file. 3. Supplying its case-study content and any
real URLs.

The project list, featured-project area and dynamic case-study pages
should all read from the same data source. Do not duplicate project
content in multiple components.

### Initial project information

-   **Project 1:** A portfolio website created as a demo/practice
    project. It is not to be presented as a client project. Details,
    screenshots and URL will be supplied later.
-   **Project 2:** A new WordPress project that Naman plans to create.
    Its topic has not yet been decided. Do not invent its subject. Keep
    the project list capable of accepting it later.

Use clearly marked placeholders in development data. Do not publish fake
live URLs or fake project images as if they were real work.

## 9. Technology and architecture

### Required application stack

-   **Next.js** using the App Router.
-   **React** for component-based UI.
-   **TypeScript** for typed application code.
-   **Tailwind CSS** for the styling foundation, with custom CSS where
    it provides a clear design benefit.
-   **GSAP** for selected purposeful animations.
-   **Lucide React** for icons if icons are needed.

Use current stable, compatible versions at setup time. Follow the
official setup conventions for the installed versions.

### Important clarification

This must be a real Next.js + React + TypeScript application, not a
single static HTML file with a large CSS block. Use reusable React
components, typed data, routes and a maintainable project structure.

CSS is still a normal and necessary part of frontend development. Do not
avoid CSS; use it professionally through Tailwind utilities, CSS modules
or global styles where appropriate.

### Frontend-only first release

Do not add a backend, database, authentication, CMS or admin dashboard
in the initial release.

The initial site can use: - Static/local project data. - Next.js pages
and components. - Static assets in `public/`. - A mailto contact link or
external social links.

A future CMS or database can be considered only if the project later
needs non-technical content editing or dynamic data management.

## 10. Animation and interaction

Use smooth, purposeful interactions. GSAP may be used for: - Subtle
page-load or hero text reveals. - Scroll-triggered reveals for selected
content. - Project image transitions. - Small hover interactions. -
Carefully designed navigation transitions.

Requirements: - Animations must not delay access to content. - Respect
`prefers-reduced-motion`. - Avoid excessive parallax, custom cursors
that interfere with usability, scroll hijacking, and long intro
sequences. - Keep mobile performance in mind. - Use animation only where
it improves hierarchy or feedback.

## 11. Responsive design

Design mobile intentionally, not as an afterthought.

Check at minimum: - Small mobile widths around 320--375px. - Common
mobile widths around 390--430px. - Tablet widths. - Laptop and desktop
widths.

Requirements: - No horizontal overflow. - Readable type at every size. -
Navigation works with touch. - Project images preserve sensible crops. -
Grid layouts adapt gracefully. - Interactive controls have usable touch
targets. - No essential information depends on hover.

## 12. Accessibility, performance and quality

-   Use semantic HTML elements within the React application.
-   Maintain keyboard navigation and visible focus states.
-   Provide meaningful alt text for real project images.
-   Ensure adequate colour contrast.
-   Use buttons for actions and links for navigation.
-   Optimise images and avoid unnecessarily large assets.
-   Avoid unnecessary dependencies.
-   Prevent console errors and broken routes.
-   Test all internal and external links.
-   Keep components readable and appropriately sized.
-   Use TypeScript types rather than spreading `any`.
-   Run the available lint, type-check and production build commands
    before declaring a milestone complete.

## 13. Suggested architecture

Claude Code should inspect the generated Next.js project first, then
propose and implement a structure along these lines, adapting to the
installed Next.js conventions:

``` text
my-portfolio/
├── public/
│   ├── images/
│   └── projects/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── work/
│   │       └── [slug]/
│   │           └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   ├── ui/
│   │   ├── home/
│   │   └── projects/
│   ├── data/
│   │   └── projects.ts
│   ├── lib/
│   └── types/
└── ...
```

This is a proposed structure, not a demand to create empty folders
without purpose. Keep the architecture as simple as possible while
meeting the requirements.

## 14. Development workflow

Build in milestones. Do not attempt to generate the entire site in one
pass.

### Milestone 1 --- Inspect and plan

-   Inspect the existing repository.
-   Confirm Node.js and package manager setup.
-   Review the current Next.js project.
-   Present the proposed architecture and dependency plan.
-   Identify any decisions requiring Naman's input.

### Milestone 2 --- Foundation and design system

-   Configure fonts, palette, spacing, grid and typography.
-   Establish global styles and reusable design tokens.
-   Build basic buttons, links and layout primitives.
-   Confirm responsive foundations.

### Milestone 3 --- Shared layout

-   Build navigation, footer and page containers.
-   Test desktop and mobile navigation.

### Milestone 4 --- Homepage

-   Build the hero and introduction.
-   Build selected-project previews.
-   Add About, Skills and Contact content.
-   Review hierarchy and readability.

### Milestone 5 --- Project system

-   Create typed project data.
-   Build reusable project previews.
-   Build dynamic project case-study routes.
-   Add empty-state and missing-data handling.

### Milestone 6 --- Motion and refinement

-   Add selected GSAP interactions.
-   Respect reduced-motion settings.
-   Refine spacing, imagery and responsive layouts.

### Milestone 7 --- Quality assurance

-   Test all routes and links.
-   Test mobile, tablet and desktop.
-   Run lint, type checking and production build.
-   Fix errors before considering the frontend complete.

At the end of each milestone, summarise what changed, what was tested
and what remains. Wait for approval before moving into a major new
milestone.

## 15. Content and decisions still required from Naman

Do not invent these. Use clear placeholders until Naman supplies them: -
Profile photograph, if desired. - Email address and social links. -
Final About text. - Confirmed list of skills and tools. - Project
titles, screenshots, descriptions and technologies. - Live project URLs
when published. - Final content for the second project once its topic is
chosen.

## 16. Definition of done

The initial portfolio is ready when: - It clearly identifies Naman
Tripathi as a WordPress website developer. - Visitors can easily
understand and navigate it. - It has a distinctive but readable Swiss +
Brutalist + Editorial visual identity. - It showcases projects using
reusable data-driven components. - Each project can have its own
detailed case-study page. - It works across mobile, tablet and
desktop. - Animations are smooth, purposeful and accessible. - No fake
project details, links, clients or achievements appear. - Lint, type
checking and production build pass. - The codebase is organised and
documented well enough to extend later.
