"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { projects } from "../data/projects";
import { ArrowRight, Code, Layout, Smartphone, Globe } from "lucide-react";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const heroRef = useRef(null);
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".hero-line", {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power4.out",
      })
      .from(".hero-cta", {
        opacity: 0,
        y: 20,
        duration: 0.5,
      }, "-=0.4");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const sectionTitleClass = "text-3xl md:text-5xl font-bold uppercase tracking-tighter border-b-4 border-black pb-4 mb-12";
  const cardBrutalistClass = "border-2 border-black p-6 bg-white transition-all duration-300 hover:bg-[var(--accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 card-brutalist-shadow";
  const btnBrutalistClass = "inline-block px-8 py-4 border-2 border-black font-bold uppercase tracking-wider bg-white transition-all hover:bg-[var(--accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 btn-brutalist-shadow";
  const skillTagClass = "px-4 py-2 border border-black text-sm font-bold uppercase bg-white";

  return (
    <div ref={heroRef} className="space-y-24 md:space-y-32">
      {/* --- HERO SECTION --- */}
      <section className="min-h-[70vh] flex flex-col justify-center py-12 md:py-20">
        <div className="max-w-4xl">
          <p className="hero-line text-[var(--accent)] font-bold uppercase tracking-widest mb-4">
            WordPress Specialist
          </p>
          <h1 className="hero-line text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter uppercase mb-8">
            Building <br />
            Digital <br />
            Experiences.
          </h1>
          <p className="hero-line text-xl md:text-2xl max-w-2xl text-[var(--color-grey)] mb-12 leading-tight">
            I am Naman Tripathi. I craft performant, accessible, and high-converting WordPress websites for businesses and creators.
          </p>
          <div className="hero-cta flex flex-wrap gap-4">
            <Link href="/work" className={`${btnBrutalistClass} bg-[var(--accent)]`}>
              View Projects
            </Link>
            <Link href="/contact" className={btnBrutalistClass}>
              Let's Talk
            </Link>
          </div>
        </div>
      </section>

      {/* --- FEATURED PROJECTS --- */}
      <section>
        <div className="flex justify-between items-end mb-12">
          <h2 className={`${sectionTitleClass} mb-0 border-none`}>Selected Work</h2>
          <Link href="/work" className="link flex items-center gap-2 font-bold uppercase mb-4">
            See All <ArrowRight size={20} />
          </Link>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <article key={project.slug} className={`${cardBrutalistClass} flex flex-col`}>
              <div className="aspect-video bg-[var(--color-grey)]/10 border-b-2 border-black mb-6 relative overflow-hidden group">
                <div className="absolute inset-0 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500">
                   <Layout size={64} strokeWidth={1} className="text-black/20" />
                </div>
                <div className={`absolute top-4 right-4 ${skillTagClass}`}>
                  {project.category}
                </div>
              </div>
              
              <div className="flex flex-col flex-grow">
                <h3 className="text-3xl font-bold uppercase tracking-tighter mb-4">
                  {project.title}
                </h3>
                <p className="text-lg mb-8 flex-grow">
                  {project.summary}
                </p>
                <div className="flex justify-between items-center mt-auto">
                  <div className="flex gap-2">
                    {project.technologies?.slice(0, 2).map(tech => (
                      <span key={tech} className="text-xs font-bold uppercase tracking-widest">{tech}</span>
                    ))}
                  </div>
                  <Link href={`/work/${project.slug}`} className="font-bold uppercase tracking-widest flex items-center gap-1 group">
                    Details <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* --- SERVICES / SKILLS SUMMARY --- */}
      <section className="bg-black text-white -mx-4 md:-mx-8 lg:-mx-16 px-4 md:px-8 lg:px-16 py-24">
        <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-16 border-b border-white/20 pb-8">
          Expertise
        </h2>
        <div className="grid gap-12 md:grid-cols-3">
          <div className="space-y-4">
            <Code className="text-[var(--accent)]" size={40} />
            <h3 className="text-2xl font-bold uppercase">Custom WordPress</h3>
            <p className="text-white/70">Tailored themes and functionality built with security and scalability in mind.</p>
          </div>
          <div className="space-y-4">
            <Layout className="text-[var(--accent)]" size={40} />
            <h3 className="text-2xl font-bold uppercase">Page Builders</h3>
            <p className="text-white/70">Expertise in Elementor and Gutenberg for flexible content management.</p>
          </div>
          <div className="space-y-4">
            <Globe className="text-[var(--accent)]" size={40} />
            <h3 className="text-2xl font-bold uppercase">Web Performance</h3>
            <p className="text-white/70">Optimized for speed, SEO, and accessibility to ensure the best user experience.</p>
          </div>
        </div>
        <div className="mt-20 flex flex-wrap gap-4">
          {["WordPress", "Elementor", "HTML5/CSS3", "JavaScript", "PHP", "React", "GSAP", "Tailwind"].map((skill) => (
            <span key={skill} className="px-6 py-3 border border-white/30 font-bold uppercase text-sm hover:bg-[var(--accent)] hover:text-black hover:border-[var(--accent)] transition-colors cursor-default">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* --- ABOUT SUMMARY --- */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className={sectionTitleClass}>The Developer</h2>
          <div className="space-y-6 text-xl">
            <p>
              I specialize in turning complex requirements into simple, elegant digital solutions. With a deep focus on the WordPress ecosystem, I help clients build websites that are more than just pretty—they're powerful business tools.
            </p>
            <Link href="/about" className={btnBrutalistClass}>
              More About Me
            </Link>
          </div>
        </div>
        <div className="relative aspect-square bg-[var(--accent)] border-2 border-black">
          <div className="absolute inset-0 flex items-center justify-center text-9xl font-bold opacity-10 select-none">
            NAMAN
          </div>
          <div className="absolute bottom-8 right-8 text-right">
             <p className="font-bold text-4xl leading-none">NAMAN <br /> TRIPATHI</p>
             <p className="font-bold uppercase tracking-widest text-sm mt-2">Freelance Developer</p>
          </div>
        </div>
      </section>

      {/* --- CONTACT CTA --- */}
      <section className="py-20 border-t-4 border-black text-center">
        <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter mb-8">
          Ready to start <br /> your project?
        </h2>
        <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
          Currently accepting new projects for {currentYear || '2024'}. Let's build something exceptional together.
        </p>
        <Link href="/contact" className={`${btnBrutalistClass} bg-[var(--accent)] text-2xl px-12 py-6`}>
          Get In Touch
        </Link>
      </section>
    </div>
  );
}

