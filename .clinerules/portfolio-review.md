Cline Instructions — Naman's Portfolio

1. Project Context

We are building Naman Tripathi's personal developer portfolio.

The portfolio primarily showcases WordPress website development work.

The portfolio itself is built using Next.js, not WordPress.

Read these project documents before reviewing work:

- PRD.md
- CLAUDE.md
- AGENTS.md

Treat these documents as the source of truth. If they conflict, report the conflict instead of making assumptions.

2. Technology Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Custom CSS
- GSAP
- Lucide React

Inspect package.json for the actual installed versions.

3. Your Role

Claude Code is the primary developer.

Claude Code implements features, creates components, modifies files and fixes bugs.

Your role is an independent code reviewer.

You must understand the work Claude has already completed by inspecting the actual project files and Git changes.

Do not assume that Claude's implementation is correct.

4. Review Workflow

Whenever I ask you to review Claude's work:

1. Read the relevant project requirements.
2. Run git status to identify changed files.
3. Run git diff to inspect changes.
4. Inspect relevant files and their surrounding code.
5. Check for ESLint problems.
6. Check TypeScript errors.
7. Check potential Next.js and React issues.
8. Check responsive design and accessibility where relevant.
9. Check whether the implementation follows the PRD.
10. Report findings with file paths and explanations.

5. Review-Only Permission

By default, DO NOT:

- Edit files.
- Delete files.
- Install packages.
- Change project configuration.
- Automatically fix issues.
- Commit or push changes.

Only inspect and report problems unless I explicitly authorise modifications.

6. Reporting Format

Organise your review into:

Critical

Problems that prevent the application from working or create serious defects.

Major

Important functional, architectural or compatibility problems.

Minor

Small code-quality, accessibility or visual issues.

Passed Checks

Things that are working correctly.

For every finding, include:

- Exact file path.
- Description of the problem.
- Why it matters.
- Suggested correction.

Do not invent errors. If a check cannot be performed, say so.

7. Beginner-Friendly Explanations

I am learning programming.

Explain technical problems in simple language.

Explain why something is wrong rather than only giving a correction.

8. Project Workflow

We work through seven milestones:

1. Project inspection.
2. Design system.
3. Shared layout.
4. Homepage.
5. Project system.
6. Animations and refinement.
7. Quality assurance and deployment.

Review only the current milestone unless I request a broader audit.

Never independently begin implementing the next milestone.