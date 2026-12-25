"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import FooterYear from "../components/FooterYear";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Header / Navigation */}
      <header className="header">
        <div className="container">
          <nav className="nav" aria-label="Main navigation">
            <Link
              href="/"
              className={`link ${pathname === "/" ? "link-active" : ""} font-semibold`}
              aria-current={pathname === "/" ? "page" : undefined}
            >
              Home
            </Link>
            <Link
              href="/work"
              className={`link ${pathname === "/work" ? "link-active" : ""}`}
              aria-current={pathname === "/work" ? "page" : undefined}
            >
              Work
            </Link>
            <Link
              href="/about"
              className={`link ${pathname === "/about" ? "link-active" : ""}`}
              aria-current={pathname === "/about" ? "page" : undefined}
            >
              About
            </Link>
            <Link
              href="/skills"
              className={`link ${pathname === "/skills" ? "link-active" : ""}`}
              aria-current={pathname === "/skills" ? "page" : undefined}
            >
              Skills
            </Link>
            <Link
              href="/contact"
              className={`link ${pathname === "/contact" ? "link-active" : ""}`}
              aria-current={pathname === "/contact" ? "page" : undefined}
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Main content area */}
      <main id="main-content" className="flex-grow container py-8 md:py-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="text-sm text-[var(--color-grey)]">
            © <FooterYear /> Naman Tripathi — WordPress Website Developer
          </p>
          <p className="text-xs text-[var(--color-grey)] mt-2">
            Built with Next.js, React, TypeScript & Tailwind CSS
          </p>
        </div>
      </footer>
    </>
  );
}