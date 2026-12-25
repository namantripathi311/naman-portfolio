export default function SkillsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Skills & Expertise</h1>

      <section className="space-y-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">WordPress</h2>
          <p className="leading-relaxed">
            Core competency in building websites with WordPress. Includes theme
            customization, plugin integration, and content structuring using custom
            post types and taxonomies.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Elementor</h2>
          <p className="leading-relaxed">
            Proficient in using Elementor page builder to create responsive,
            visually engaging page layouts without extensive custom code.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">HTML & CSS</h2>
          <p className="leading-relaxed">
            Strong foundation in semantic HTML5 and modern CSS (including Flexbox,
            Grid, and custom properties). Skilled in writing clean, maintainable
            stylesheets.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">JavaScript</h2>
          <p className="leading-relaxed">
            Ability to add interactivity and dynamic functionality using vanilla
            JavaScript. Experience with ES6+ syntax and modular patterns.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Tools & Workflow</h2>
          <ul className="list-disc list-inside space-y-2 leading-relaxed">
            <li>Git for version control and collaborative development.</li>
            <li>Responsive design and mobile‑first approach.</li>
            <li>Accessibility (a11y) considerations and semantic markup.</li>
            <li>Performance optimization and lazy loading.</li>
            <li>Modern build tools (Next.js, Tailwind CSS) for frontend development.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Design & Prototyping</h2>
          <p className="leading-relaxed">
            Basic understanding of design principles (Swiss + Brutalist + Editorial
            influences) and ability to translate mockups into functional UI.
          </p>
        </div>
      </section>

      <section className="mt-12 p-6 border border-[var(--color-grey)] rounded-lg bg-[var(--color-white)] dark:bg-[var(--background)]">
        <h2 className="text-xl font-semibold mb-4">Note on Skill Levels</h2>
        <p className="leading-relaxed">
          These are the skills I have actually used in real projects or are actively
          learning. I do not list arbitrary proficiency percentages. If you want
          confirmation of my experience with a particular technology, please
          reach out via the contact page.
        </p>
      </section>
    </div>
  );
}