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
          <a className="nav-link nav-link-mobile" href="/login">Sign in</a>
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

      <main className="projects-page" data-project-layout="timeline">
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
                <a className="social-facebook" href="https://www.facebook.com/GDGonCampusTUPManila" target="_blank" rel="noreferrer" aria-label="Facebook">
                  <svg viewBox="0 0 42 40" aria-hidden="true"><path d="M42 20.0501C42 8.98246 32.592 0 21 0C9.408 0 0 8.98246 0 20.0501C0 29.7544 7.224 37.8346 16.8 39.6992V26.0652H12.6V20.0501H16.8V15.0376C16.8 11.1679 20.097 8.02005 24.15 8.02005H29.4V14.0351H25.2C24.045 14.0351 23.1 14.9373 23.1 16.0401V20.0501H29.4V26.0652H23.1V40C33.705 38.9975 42 30.4561 42 20.0501Z" /></svg>
                </a>
                <a className="social-instagram" href="https://www.instagram.com/gdgoctup/" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <svg viewBox="0 0 40 40" aria-hidden="true">
                    <defs>
                      <path id="instagram-glyph" d="M11.6 0H28.4C34.8 0 40 5.2 40 11.6V28.4C40 31.4765 38.7779 34.427 36.6024 36.6024C34.427 38.7779 31.4765 40 28.4 40H11.6C5.2 40 0 34.8 0 28.4V11.6C0 8.52349 1.22214 5.57298 3.39756 3.39756C5.57298 1.22214 8.52349 0 11.6 0ZM11.2 4C9.29044 4 7.45909 4.75857 6.10883 6.10883C4.75857 7.45909 4 9.29044 4 11.2V28.8C4 32.78 7.22 36 11.2 36H28.8C30.7096 36 32.5409 35.2414 33.8912 33.8912C35.2414 32.5409 36 30.7096 36 28.8V11.2C36 7.22 32.78 4 28.8 4H11.2ZM30.5 7C31.163 7 31.7989 7.26339 32.2678 7.73223C32.7366 8.20107 33 8.83696 33 9.5C33 10.163 32.7366 10.7989 32.2678 11.2678C31.7989 11.7366 31.163 12 30.5 12C29.837 12 29.2011 11.7366 28.7322 11.2678C28.2634 10.7989 28 10.163 28 9.5C28 8.83696 28.2634 8.20107 28.7322 7.73223C29.2011 7.26339 29.837 7 30.5 7ZM20 10C22.6522 10 25.1957 11.0536 27.0711 12.9289C28.9464 14.8043 30 17.3478 30 20C30 22.6522 28.9464 25.1957 27.0711 27.0711C25.1957 28.9464 22.6522 30 20 30C17.3478 30 14.8043 28.9464 12.9289 27.0711C11.0536 25.1957 10 22.6522 10 20C10 17.3478 11.0536 14.8043 12.9289 12.9289C14.8043 11.0536 17.3478 10 20 10ZM20 14C18.4087 14 16.8826 14.6321 15.7574 15.7574C14.6321 16.8826 14 18.4087 14 20C14 21.5913 14.6321 23.1174 15.7574 24.2426C16.8826 25.3679 18.4087 26 20 26C21.5913 26 23.1174 25.3679 24.2426 24.2426C25.3679 23.1174 26 21.5913 26 20C26 18.4087 25.3679 16.8826 24.2426 15.7574C23.1174 14.6321 21.5913 14 20 14Z" />
                      <linearGradient id="instagram-gradient" x1="35.83" y1="3.5" x2="6.33" y2="40" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#9000dc" />
                        <stop offset="0.36" stopColor="#e41996" />
                        <stop offset="0.71" stopColor="#fe5762" />
                        <stop offset="1" stopColor="#fecf1d" />
                      </linearGradient>
                    </defs>
                    <use href="#instagram-glyph" />
                    <use className="instagram-colour" href="#instagram-glyph" fill="url(#instagram-gradient)" />
                  </svg>
                </a>
                <a className="social-linkedin" href="https://www.linkedin.com/company/gdgoctupmanila" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M35.3333 0C36.5047 0 37.6281 0.465326 38.4564 1.29361C39.2847 2.1219 39.75 3.24529 39.75 4.41667V35.3333C39.75 36.5047 39.2847 37.6281 38.4564 38.4564C37.6281 39.2847 36.5047 39.75 35.3333 39.75H4.41667C3.24529 39.75 2.1219 39.2847 1.29361 38.4564C0.465326 37.6281 0 36.5047 0 35.3333V4.41667C0 3.24529 0.465326 2.1219 1.29361 1.29361C2.1219 0.465326 3.24529 0 4.41667 0H35.3333ZM34.2292 34.2292V22.525C34.2292 20.6157 33.4707 18.7845 32.1206 17.4344C30.7705 16.0843 28.9393 15.3258 27.03 15.3258C25.1529 15.3258 22.9667 16.4742 21.9067 18.1967V15.7454H15.7454V34.2292H21.9067V23.3421C21.9067 21.6417 23.2758 20.2504 24.9762 20.2504C25.7962 20.2504 26.5826 20.5761 27.1624 21.1559C27.7422 21.7357 28.0679 22.5221 28.0679 23.3421V34.2292H34.2292ZM8.56833 12.2783C9.55229 12.2783 10.4959 11.8875 11.1917 11.1917C11.8875 10.4959 12.2783 9.55229 12.2783 8.56833C12.2783 6.51458 10.6221 4.83625 8.56833 4.83625C7.57852 4.83625 6.62925 5.22945 5.92935 5.92935C5.22945 6.62925 4.83625 7.57852 4.83625 8.56833C4.83625 10.6221 6.51458 12.2783 8.56833 12.2783ZM11.6379 34.2292V15.7454H5.52083V34.2292H11.6379Z" /></svg>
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
