export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">About Me</h1>

      <section className="space-y-6 text-lg leading-relaxed">
        <p>
          I’m Naman Tripathi, a WordPress website developer with a passion for building
          thoughtful, functional and visually engaging websites. My journey into web
          development began with a curiosity for how websites work and has evolved into a
          focus on WordPress—a platform that powers a huge portion of the internet and offers
          incredible flexibility for both developers and content creators.
        </p>
        <p>
          I’m interested in creating websites that are not only beautiful but also
          accessible, performant, and easy to maintain. My experience includes working with
          Elementor, custom CSS, HTML, and JavaScript to bring designs to life on the WordPress
          platform.
        </p>
        <p>
          This portfolio itself is a demonstration of my skills—a project I built as a
          practice exercise to showcase the entire workflow of designing, developing, and
          deploying a modern, responsive portfolio website. While it serves as a portfolio
          for my work, it also reflects my commitment to learning and sharing knowledge
          about web development.
        </p>
        <p>
          I’m constantly learning and exploring new technologies to stay current with the
          ever‑evolving web landscape. My goal is to create websites that not only meet
          functional requirements but also provide an enjoyable experience for users and
          a smooth workflow for content editors.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Current Focus</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Deepening my expertise in WordPress theming and custom post types.</li>
          <li>Expanding my front‑end skill set with modern JavaScript frameworks.</li>
          <li>Learning accessibility best practices for inclusive design.</li>
          <li>Exploring performance optimization for WordPress sites.</li>
        </ul>
      </section>
    </div>
  );
}