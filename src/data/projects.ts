import { Project } from "../types/project";

/**
 * Project showcase data for Naman Tripathi portfolio.
 *
 * This is the single source of truth for all portfolio projects.
 * Adding a project normally requires:
 * 1. Adding its images to an organised folder under `public/projects/`.
 * 2. Adding one entry to this file.
 * 3. Supplying its case-study content and any real URLs.
 *
 * IMPORTANT: Do not publish fake live URLs, clients, years or achievements.
 * Use clear placeholders until Naman supplies real information.
 */

export const projects: Project[] = [
  {
    // Project 1 – a demo/practice portfolio website (current project itself)
    slug: "demo-portfolio",
    title: "Portfolio Website (Demo/Practice)",
    category: "Next.js, React, TypeScript, Tailwind CSS",
    summary:
      "A personal portfolio built as a demonstration and practice project. " +
      "It showcases the skills and workflow for creating modern, accessible web applications.",
    description:
      "This portfolio was created to demonstrate Naman's proficiency with the latest frontend tools. " +
      "It serves as a living example of best practices in design, accessibility, and maintainability. " +
      "The project includes a complete design system, reusable components, and a data-driven project showcase.",
    coverImage: "/projects/demo-cover-placeholder.svg",
    gallery: [
      "/projects/demo-gallery-1.svg",
      "/projects/demo-gallery-2.svg",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Lucide React"],
    status: "Completed",
    featured: true,
    liveUrl: "https://github.com/Naman2109/naman-portfolio", // Placeholder – replace with real URL when live
    sourceUrl: "https://github.com/Naman2109/naman-portfolio",
    year: 2025,
    role: "Lead Developer, Designer, Content Writer",
  },
  {
    // Project 2 – a new WordPress project (subject undecided)
    slug: "new-wordpress-project",
    title: "WordPress Website (Planned)",
    category: "WordPress, Elementor, Custom Theme",
    summary:
      "A new website built with WordPress, planned for Naman to lead the development. " +
      "The specific topic or purpose has not yet been decided.",
    description:
      "This project is in the planning phase. Naman will design and develop a custom WordPress website " +
      "using modern front‑end practices and best‑in‑class performance. " +
      "The exact requirements and content will be determined once the client or Naman's next goal is defined.",
    coverImage: "/projects/wordpress-placeholder.svg",
    gallery: [], // To be filled once the project is clearer
    technologies: ["WordPress", "Elementor", "PHP", "CSS", "JavaScript"],
    status: "Planned",
    featured: false,
    liveUrl: undefined, // Not yet available – will be added when published
    sourceUrl: undefined,
    year: undefined,
    role: "Lead Developer, Designer, WordPress Specialist",
  },
];
