export interface Project {
  /** URL-friendly identifier used in routes like `/work/[slug]` */
  slug: string;

  /** Human-readable project title */
  title: string;

  /** Brief category or type of work (e.g., "WordPress", "Elementor") */
  category: string;

  /** Short summary shown in project lists or cards */
  summary: string;

  /** Full case‑study content – rendered on the individual project page */
  description?: string;

  /** Primary cover image (relative to `/`) – used for thumbnails and hero */
  coverImage?: string;

  /** Optional gallery of additional screenshots or images */
  gallery?: string[];

  /** Technologies actually used (e.g., ["WordPress", "HTML", "CSS", "JS"]) */
  technologies?: string[];

  /** Project status (e.g., "Completed", "In Progress", "Planned") */
  status?: "Completed" | "In Progress" | "Planned";

  /** Whether the project appears in featured/highlighted sections */
  featured?: boolean;

  /** Live website URL – only when actually published */
  liveUrl?: string;

  /** Source code URL (GitHub, etc.) – optional */
  sourceUrl?: string;

  /** Year created or launched */
  year?: number;

  /** Naman's specific role and contribution */
  role?: string;
}