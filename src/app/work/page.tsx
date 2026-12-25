import Link from "next/link";
import { projects } from "../../data/projects";
import { ArrowRight, Layout } from "lucide-react";

export default function WorkPage() {
  const sectionTitleClass = "text-4xl md:text-6xl font-bold uppercase tracking-tighter border-b-4 border-black pb-4 mb-12";
  const cardBrutalistClass = "border-2 border-black p-6 bg-white transition-all duration-300 hover:bg-[var(--accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 card-brutalist-shadow";
  const skillTagClass = "px-4 py-2 border border-black text-sm font-bold uppercase bg-white";

  return (
    <div className="space-y-12 md:space-y-20">
      <header>
        <h1 className={sectionTitleClass}>Selected Work</h1>
        <p className="text-xl md:text-2xl text-[var(--color-grey)] max-w-2xl leading-tight">
          A collection of WordPress website development work and specialized digital projects.
        </p>
      </header>

      <div className="grid gap-12 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.slug} className={`${cardBrutalistClass} flex flex-col`}>
            {/* Project Image Placeholder */}
            <div className="aspect-video bg-[var(--color-grey)]/10 border-b-2 border-black mb-6 relative overflow-hidden group -mx-6 -mt-6">
              <div className="absolute inset-0 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500">
                 <Layout size={64} strokeWidth={1} className="text-black/20" />
              </div>
              <div className={`absolute top-4 right-4 ${skillTagClass}`}>
                {project.category}
              </div>
            </div>

            <div className="flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-3xl font-bold uppercase tracking-tighter">
                  {project.title}
                </h2>
                {project.status && (
                  <span className="text-xs font-bold uppercase tracking-widest border border-black px-2 py-1 bg-white">
                    {project.status}
                  </span>
                )}
              </div>

              <p className="text-lg mb-8 flex-grow">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies?.map((tech) => (
                  <span key={tech} className="text-xs font-bold uppercase tracking-widest bg-black text-white px-2 py-1">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center mt-auto pt-6 border-t-2 border-black">
                <Link href={`/work/${project.slug}`} className="font-bold uppercase tracking-widest flex items-center gap-1 group">
                  Case Study <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold uppercase tracking-widest hover:underline"
                  >
                    Live Site ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}