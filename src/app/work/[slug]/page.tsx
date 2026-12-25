import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "../../../data/projects";
import { ArrowLeft, ExternalLink, Code, Layout } from "lucide-react";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const btnBrutalistClass = "inline-flex items-center gap-2 px-8 py-4 border-2 border-black font-bold uppercase tracking-wider bg-white transition-all hover:bg-[var(--accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 btn-brutalist-shadow";

  return (
    <article className="space-y-12 md:space-y-20">
      {/* Back link */}
      <Link href="/work" className="inline-flex items-center gap-2 font-bold uppercase tracking-widest hover:text-[var(--accent)] transition-colors">
        <ArrowLeft size={20} /> Back to Work
      </Link>

      {/* Header */}
      <header>
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="px-4 py-2 border-2 border-black font-bold uppercase text-sm bg-[var(--accent)]">
            {project.category}
          </span>
          {project.status && (
            <span className="px-4 py-2 border-2 border-black font-bold uppercase text-sm bg-white">
              {project.status}
            </span>
          )}
        </div>

        <h1 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter leading-[0.9] mb-8">
          {project.title}
        </h1>

        <p className="text-xl md:text-3xl font-medium leading-tight max-w-4xl">
          {project.summary}
        </p>

        {/* Project Meta Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-0 mt-16 border-2 border-black bg-black">
          {project.year && (
            <div className="bg-white p-8 border-r-2 border-b-2 border-black sm:border-b-0 md:border-b-0">
              <span className="block text-sm font-bold uppercase tracking-widest mb-2 opacity-50">Year</span>
              <span className="text-xl font-bold">{project.year}</span>
            </div>
          )}
          {project.role && (
            <div className="bg-white p-8 border-r-2 border-b-2 border-black md:border-b-0">
              <span className="block text-sm font-bold uppercase tracking-widest mb-2 opacity-50">Role</span>
              <span className="text-xl font-bold">{project.role}</span>
            </div>
          )}
          {project.technologies && (
            <div className="bg-white p-8 md:col-span-2 border-black">
              <span className="block text-sm font-bold uppercase tracking-widest mb-2 opacity-50">Stack</span>
              <div className="flex flex-wrap gap-2">
                {project.technologies?.map(tech => (
                  <span key={tech} className="text-sm font-bold uppercase tracking-widest bg-black text-white px-2 py-1">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap gap-6 mt-12">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnBrutalistClass} bg-[var(--accent)]`}
            >
              Visit Live Site <ExternalLink size={20} />
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={btnBrutalistClass}
            >
              View Source <Code size={20} />
            </a>
          )}
        </div>
      </header>

      {/* Hero Image / Placeholder */}
      <div className="w-full aspect-video bg-[var(--color-grey)]/10 border-4 border-black relative flex items-center justify-center overflow-hidden">
         <div className="absolute inset-0 opacity-5 flex items-center justify-center text-[15vw] font-bold select-none leading-none">
            WORK
         </div>
         <Layout size={120} strokeWidth={1} className="text-black/10 relative z-10" />
      </div>

      {/* Case Study Content */}
      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-12">
          <section className="space-y-6">
            <h2 className="text-4xl font-bold uppercase tracking-tighter border-b-4 border-black pb-4">
              Overview
            </h2>
            <div className="text-xl leading-relaxed space-y-4">
              {project.description ? (
                 project.description.split('\n').map((para, i) => (
                   <p key={i}>{para}</p>
                 ))
              ) : (
                <p>{project.summary}</p>
              )}
            </div>
          </section>

          {project.gallery && project.gallery.length > 0 && (
            <section className="space-y-8">
              <h2 className="text-4xl font-bold uppercase tracking-tighter border-b-4 border-black pb-4">
                Gallery
              </h2>
              <div className="grid gap-8">
                {project.gallery.map((img, i) => (
                  <div
                    key={i}
                    className="aspect-video bg-[var(--color-grey)]/10 border-2 border-black flex items-center justify-center"
                  >
                    <span className="text-sm font-bold uppercase opacity-30">Gallery View {i + 1}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar / Extra Info */}
        <aside className="space-y-12">
           <div className="border-4 border-black p-8 bg-[var(--accent)] card-brutalist-shadow">
              <h3 className="text-2xl font-bold uppercase tracking-tighter mb-6">Key Features</h3>
              <ul className="space-y-4 font-bold uppercase text-sm tracking-widest">
                 <li className="flex gap-2">/ Custom Theme</li>
                 <li className="flex gap-2">/ SEO Optimized</li>
                 <li className="flex gap-2">/ Responsive Design</li>
                 <li className="flex gap-2">/ Performance Focused</li>
              </ul>
           </div>

           <div className="border-4 border-black p-8 bg-white card-brutalist-shadow">
              <h3 className="text-2xl font-bold uppercase tracking-tighter mb-6">Need a similar site?</h3>
              <p className="font-medium mb-8">Let's discuss how I can help you achieve your digital goals.</p>
              <Link href="/contact" className="inline-block w-full text-center py-4 border-2 border-black font-bold uppercase bg-black text-white hover:bg-[var(--accent)] hover:text-black transition-colors">
                Get In Touch
              </Link>
           </div>
        </aside>
      </div>

      {/* Footer Navigation */}
      <footer className="mt-16 pt-8 border-t-4 border-black flex justify-between items-center">
        <Link href="/work" className="font-bold uppercase tracking-widest hover:text-[var(--accent)] transition-colors">
          ← All Projects
        </Link>
      </footer>
    </article>
  );
}