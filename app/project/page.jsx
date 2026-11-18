export const metadata = {
  title: "Projects — GDGoC TUP Manila",
  description:
    "Explore projects built by members of Google Developer Groups on Campus at TUP Manila.",
};

const projectTeams = [
  {
    name: "UI/UX Designers",
    members: [
      "Alfred M. Reyes",
      "Sharmaine Hannah Valenzuela",
      "Lowel-Jay Rubino",
      "Vince Merick Santos",
    ],
  },
  {
    name: "Front End Developers",
    members: [
      "John Paul S. Monter",
      "Dan Jheniel",
      "P. Bringas",
      "Irwen G. Fronda",
      "Catherine Mae G. Dela Cruz",
    ],
  },
  {
    name: "AI/ML Developers",
    members: [
      "Red Dumalagan",
      "Axel Magallanes",
      "Christan Aningat",
      "Vince Merick Santos",
    ],
  },
  {
    name: "Back End Developers",
    members: ["Alex Galedo", "Eldian Maxi D. Punzalan", "Sean V. Lucino"],
  },
];

const projectLayoutPreviews = [
  {
    year: "Year",
    category: "Project category",
    title: "Project title goes here",
    description:
      "Add a short description of the project, the problem it solves, and who it helps.",
    technologies: ["Technology", "Technology"],
    team: "Team or department",
    size: "preview-card-tall",
  },
  {
    year: "Year",
    category: "Web application",
    title: "Another project title",
    description: "A brief overview of this project and what makes it useful.",
    technologies: ["Framework", "Database"],
    team: "Project team",
    size: "preview-card-short",
  },
  {
    year: "Year",
    category: "Mobile application",
    title: "A third project example",
    description:
      "Describe the goal, the main features, and the experience the team created.",
    technologies: ["Platform", "Language"],
    team: "Project team",
    size: "preview-card-medium",
  },
  {
    year: "Year",
    category: "Community project",
    title: "Your next project",
    description:
      "Project entries can include a summary, tools used, contributors, and a link.",
    technologies: ["Tool", "Tool"],
    team: "Team or department",
    size: "preview-card-medium",
  },
];

function ProjectPreviewCard({ project, index, className = "" }) {
  return (
    <article
      className={`project-preview-card ${project.size} ${className}`.trim()}
    >
      <div className="project-preview-image" role="img" aria-label="Project image placeholder">
        <span>Project image</span>
        <small>{String(index + 1).padStart(2, "0")}</small>
      </div>
      <div className="project-preview-content">
        <p className="project-preview-category">{project.category}</p>
        <h2>{project.title}</h2>
        <p className="project-preview-description">{project.description}</p>
        <div className="project-preview-tags" aria-label="Technology placeholders">
          {project.technologies.map((technology, technologyIndex) => (
            <span key={`${technology}-${technologyIndex}`}>{technology}</span>
          ))}
        </div>
        <p className="project-preview-team">{project.team}</p>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span></span>
      </div>
      <header className="site-header">
        <a className="brand" href="/" aria-label="GDGoC TUP Manila home">
          <img
            className="brand-mark"
            src="/assets/gdgoc-mark.png"
            alt=""
            aria-hidden="true"
          />
          <span className="brand-name">
            <strong>GDGoC</strong>
            <small>TUP Manila</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="primary-navigation"
          aria-label="Open navigation"
        >
          <span></span>
          <span></span>
        </button>

        <nav className="navigation" id="primary-navigation" aria-label="Main navigation">
          <a className="nav-link" href="/">
            Home
          </a>
          <a
            className="nav-link"
            href="https://gdg.community.dev/gdg-on-campus-technological-university-of-the-philippines-manila-philippines/"
          >
            Events
          </a>
          <a className="nav-link is-active" href="/project" aria-current="page">
            Projects
          </a>
          <a className="nav-link" href="/team">
            Team
          </a>
          <a
            className="nav-link shebuilds-link"
            href="https://www.gdgoctupm.com/shebuilds"
            aria-label="SheBuilds"
          >
            <svg
              className="shebuilds-wordmark"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 248 97"
              role="img"
              aria-labelledby="shebuilds-title"
            >
              <title id="shebuilds-title">SheBuilds</title>
              <text
                x="20"
                y="64"
                fontFamily="Pacifico, cursive"
                fontSize="48"
                stroke="#ffffff"
                strokeWidth="6"
                strokeLinejoin="round"
                strokeLinecap="round"
                fill="none"
              >
                SheBuilds
              </text>
              <text
                x="20"
                y="64"
                fontFamily="Pacifico, cursive"
                fontSize="48"
                fill="#CC1F78"
              >
                SheBuilds
              </text>
            </svg>
          </a>
        </nav>

        <div className="header-actions">
          <a className="sign-in" href="/login">
            Sign in
          </a>
          <button
            className="theme-toggle"
            type="button"
            aria-label="Switch to light mode"
            aria-pressed="false"
          >
            <svg className="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
            <svg className="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
            </svg>
            <span className="theme-toggle-label">Light mode</span>
          </button>
          <a
            className="button button-small button-red"
            href="https://gdg.community.dev/gdg-on-campus-technological-university-of-the-philippines-manila-philippines/"
          >
            Join GDGoC
          </a>
        </div>
      </header>

      <main className="projects-page" data-project-layout="gallery">
        <section className="projects-page-hero" aria-labelledby="projects-page-title">
          <p className="section-kicker">
            <span>Made together</span>
          </p>
          <h1 id="projects-page-title">
            Explore our <span>Project</span>
          </h1>
          <p className="projects-page-intro">
            Explore tech excellence with GDGoC TUP Manila! Join us for{" "}
            <span className="text-blue">innovative projects</span>,{" "}
            <span className="text-red">tech excellence</span>, vibrant events, and a{" "}
            <span className="text-green">dynamic community</span>. Elevate your skills and
            be part of shaping the future together.
          </p>
        </section>

        <details className="team-layout-picker project-layout-picker">
          <summary className="team-layout-picker-trigger">
            <span>Project layout</span>
            <strong data-project-layout-current>Gallery</strong>
            <span className="team-layout-picker-icon" aria-hidden="true">
              ▾
            </span>
          </summary>
          <div className="team-layout-options" role="group" aria-label="Choose a project layout">
            <button type="button" data-project-layout-option="gallery" aria-pressed="true">
              Gallery
            </button>
            <button type="button" data-project-layout-option="editorial" aria-pressed="false">
              Editorial
            </button>
            <button type="button" data-project-layout-option="masonry" aria-pressed="false">
              Masonry
            </button>
            <button type="button" data-project-layout-option="timeline" aria-pressed="false">
              Timeline
            </button>
          </div>
        </details>

        <div className="project-layout-content">
          <section className="project-gallery-preview" aria-label="Gallery project preview">
            <p className="project-preview-note">Sample content preview</p>
            <div className="project-gallery-grid">
              {projectLayoutPreviews.map((project, index) => (
                <ProjectPreviewCard
                  key={project.title}
                  project={project}
                  index={index}
                  className="project-gallery-card"
                />
              ))}
            </div>
          </section>

          <section className="project-editorial-preview" aria-label="Editorial project preview">
            <p className="project-preview-note">Sample content preview</p>
            <div className="project-editorial-list">
              {projectLayoutPreviews.map((project, index) => (
                <ProjectPreviewCard
                  key={project.title}
                  project={project}
                  index={index}
                  className={index === 0 ? "project-editorial-featured" : "project-editorial-card"}
                />
              ))}
            </div>
          </section>

          <section className="project-masonry-preview" aria-label="Masonry project preview">
            <p className="project-preview-note">Sample content preview</p>
            <div className="project-masonry-grid">
              {projectLayoutPreviews.map((project, index) => (
                <ProjectPreviewCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </section>

          <section className="project-timeline-preview" aria-label="Timeline project preview">
            <p className="project-preview-note">Sample content preview</p>
            <ol className="project-timeline-list">
              {projectLayoutPreviews.map((project, index) => (
                <li className="project-timeline-entry" key={project.title}>
                  <div className="project-timeline-year">
                    <span>{project.year}</span>
                    <i aria-hidden="true"></i>
                  </div>
                  <article className="project-timeline-card">
                    <div className="project-preview-image" aria-label="Project image placeholder">
                      <span>Project image</span>
                      <small>{String(index + 1).padStart(2, "0")}</small>
                    </div>
                    <div className="project-preview-content">
                      <p className="project-preview-category">{project.category}</p>
                      <h2>{project.title}</h2>
                      <p className="project-preview-description">{project.description}</p>
                      <div className="project-preview-tags" aria-label="Technology placeholders">
                        {project.technologies.map((technology, technologyIndex) => (
                          <span key={`${technology}-${technologyIndex}`}>{technology}</span>
                        ))}
                      </div>
                      <p className="project-preview-team">{project.team}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </section>

          <section className="project-showcase" aria-label="Featured project">
            <article className="project-card">
              <div className="project-logo-tile">
                <img
                  className="project-logo"
                  src="/assets/gdgoc-mark.png"
                  alt="GDGoC TUP Manila mark"
                />
              </div>
              <div className="project-card-content">
                <p className="project-card-eyebrow">Featured project</p>
                <h2>GDGoC TUPM - Official Website</h2>
                <p className="project-card-description">
                  Welcome to the Google Developer Groups on Campus - TUP Manila website.
                  Immerse yourself in a community of dedicated members, uncover a diverse
                  array of services, and actively engage in the development of unforgettable
                  projects!
                </p>
                <div className="project-teams">
                  {projectTeams.map((team) => (
                    <section className="project-team" key={team.name} aria-label={team.name}>
                      <h3>{team.name}</h3>
                      <ul>
                        {team.members.map((member) => (
                          <li key={member}>{member}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
                <a
                  className="button button-red project-card-cta"
                  href="https://www.gdgoctupm.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </section>

          <section className="projects-coming-soon" aria-label="More projects coming soon">
            <span className="project-screw project-screw-top-left" aria-hidden="true"></span>
            <span className="project-screw project-screw-top-right" aria-hidden="true"></span>
            <span className="project-screw project-screw-bottom-left" aria-hidden="true"></span>
            <span className="project-screw project-screw-bottom-right" aria-hidden="true"></span>
            <p>Stay Tuned for more upcoming Projects!</p>
          </section>
        </div>
      </main>

      <footer className="site-footer projects-page-footer" id="join">
        <div className="footer-main">
          <div className="footer-inner">
            <div className="footer-invite">
              <p className="section-kicker">
                <span>Let’s make something</span>
              </p>
              <h2>
                Let’s connect<span className="text-red">!</span>
              </h2>
              <p>Want to be part of our community? Have something in mind?</p>
              <div className="footer-actions">
                <a
                  className="button button-red"
                  href="https://gdg.community.dev/gdg-on-campus-technological-university-of-the-philippines-manila-philippines/"
                >
                  Join the community <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="button button-outline"
                  href="https://www.facebook.com/GDGonCampusTUPManila"
                  target="_blank"
                  rel="noreferrer"
                >
                  Message us
                </a>
              </div>
            </div>
            <div className="footer-social">
              <p className="section-kicker">
                <span>Stay in the loop</span>
              </p>
              <h2>
                Keep up with us<span className="text-blue">!</span>
              </h2>
              <p>Follow along for events, projects, and community updates.</p>
              <div className="social-links" aria-label="Social media">
                <a
                  href="https://www.facebook.com/GDGonCampusTUPManila"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.8-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/gdgoctup/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle className="icon-fill" cx="17.7" cy="6.6" r="1" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/gdgoctupmanila"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 8.5v10M5 5.5v.1M9.5 18.5v-6a3 3 0 0 1 6 0v6M9.5 10v8.5M18.5 18.5v-6a3 3 0 0 0-6 0" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="footer-brand" href="/" aria-label="GDGoC TUP Manila, back to home">
            <img
              className="brand-mark"
              src="/assets/gdgoc-mark.png"
              alt=""
              aria-hidden="true"
            />
            <span className="brand-name">
              <strong>Google Developer Groups on Campus</strong>
              <small>Technological University of the Philippines — Manila</small>
            </span>
          </a>
          <p>© 2026 GDGoC TUP Manila. Built by the community.</p>
        </div>
      </footer>
    </>
  );
}
