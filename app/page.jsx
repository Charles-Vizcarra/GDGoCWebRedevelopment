import TiltedCard, { TiltedCardLayer } from "./TiltedCard";
import Carousel from "./Carousel";

const heroTilt = {
  containerWidth: "100%",
  containerHeight: "auto",
  imageWidth: "100%",
  imageHeight: "auto",
  rotateAmplitude: 5,
  scaleOnHover: 1.05,
  glare: 0.5,
  shadow: 0.5,
  radius: 28,
  // The hero is already in view on load, and the card's fade-in would hide the server-rendered photo first.
  intro: false,
};

// Placeholder slides for now. To show a photo, give its slide an image and alt text,
// e.g. { image: "/assets/homepage/DSC09748-1200.webp", alt: "GDGoC members at a chapter event" }.
const communityPhotos = [{}, {}, {}];

export default function Home() {
  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><span></span></div>
          <header className="site-header">
            <a className="brand" href="/" aria-label="GDGoC TUP Manila home">
              <img className="brand-mark" src="/assets/gdgoc-mark.png" alt="" aria-hidden="true" />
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
              <span></span><span></span>
            </button>
      
            <nav className="navigation" id="primary-navigation" aria-label="Main navigation">
              <a className="nav-link is-active" href="#home">Home</a>
              <a className="nav-link" href="https://gdg.community.dev/gdg-on-campus-technological-university-of-the-philippines-manila-philippines/">Events</a>
              <a className="nav-link" href="/project">Projects</a>
              <a className="nav-link" href="/team">Team</a>
              <a className="nav-link shebuilds-link" href="https://www.gdgoctupm.com/shebuilds" aria-label="SheBuilds">
                <svg className="shebuilds-wordmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 248 97" role="img" aria-labelledby="shebuilds-title">
                  <title id="shebuilds-title">SheBuilds</title>
                  <text x="20" y="64" fontFamily="Pacifico, cursive" fontSize="48" stroke="#ffffff" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill="none">SheBuilds</text>
                  <text x="20" y="64" fontFamily="Pacifico, cursive" fontSize="48" fill="#CC1F78">SheBuilds</text>
                </svg>
              </a>
              <a className="nav-link nav-link-mobile" href="/login">Sign in</a>
            </nav>
      
            <div className="header-actions">
              <a className="sign-in" href="/login">Sign in</a>
              <button className="theme-toggle" type="button" aria-label="Switch to light mode" aria-pressed="false">
                <svg className="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
                <svg className="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
                </svg>
                <span className="theme-toggle-label">Light mode</span>
              </button>
              <a className="button button-small button-red" href="#join">Join GDGoC</a>
            </div>
          </header>
      
          <main className="home-page" data-home-layout="community">
            <section className="hero" id="home" data-home-image-layout="wide" aria-labelledby="hero-title">
              <div className="hero-copy">
                <p className="eyebrow"><span className="eyebrow-dot"></span> AY 2026 — 2027</p>
                <h1 id="hero-title" aria-label="Google Developer Groups on Campus"><span className="google-wordmark"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></span><br />Developer Groups<br />on Campus</h1>
                <p className="hero-description">
                  The official Google Developer Groups chapter at the Technological University of the
                  Philippines — Manila. Learn, build, and grow with fellow student developers.
                </p>
                <div className="hero-actions">
                  <a className="button button-red" href="#join">
                    Join GDGoC <span aria-hidden="true">↗</span>
                  </a>
                  <a className="button button-outline" href="https://gdg.community.dev/gdg-on-campus-technological-university-of-the-philippines-manila-philippines/">
                    See upcoming events <span aria-hidden="true">→</span>
                  </a>
                </div>
                <p className="hero-note">Open to all TUP Manila students, from any program.</p>
              </div>
      
              <div className="hero-gallery" aria-label="GDGoC community highlights">
                {/* The default 800px perspective warps a full-width card's near edge. */}
                <TiltedCard {...heroTilt} perspective={2000}>
                  <div className="gallery-art has-photo is-showing-title" data-slide="0">
                    <div className="gallery-photos">
                      {["DSC09748", "DSC09749", "DSC09750"].map((name, index) => (
                        <img
                          key={name}
                          className="gallery-photo"
                          src={`/assets/homepage/${name}-2400.webp`}
                          srcSet={`/assets/homepage/${name}-1200.webp 1200w, /assets/homepage/${name}-2400.webp 2400w`}
                          sizes="(max-width: 760px) 100vw, 1300px"
                          width="2400"
                          height="1350"
                          alt="GDGoC TUP Manila members gathered for a group photo at a chapter event"
                          decoding="async"
                          fetchPriority={index === 0 ? "high" : "low"}
                        />
                      ))}
                    </div>
                    <span className="art-corner art-corner-green" aria-hidden="true"></span>
                    <span className="art-corner art-corner-yellow" aria-hidden="true"></span>
                    <span className="gallery-grid" aria-hidden="true"></span>
                    <span className="gallery-scanline" aria-hidden="true"></span>
                    <div className="gallery-hud" aria-hidden="true">
                      <span className="hud-label">GDG / TUPM</span>
                      <span className="hud-location">CAMPUS COMMUNITY <i></i></span>
                    </div>
                    <svg className="gallery-connector" viewBox="0 0 160 110" aria-hidden="true">
                      <path d="M2 106V60h48V14h108" />
                      <circle cx="2" cy="106" r="3" />
                      <circle cx="50" cy="60" r="3" />
                      <circle cx="158" cy="14" r="3" />
                    </svg>
                    <TiltedCardLayer depth={30}>
                      <div className="gallery-message" aria-live="polite">
                        <span className="gallery-kicker">A place to make things happen</span>
                        <strong className="gallery-title">Your community,<br />in focus.</strong>
                        <span className="gallery-caption">Talks, meetups, and Google tech sessions</span>
                      </div>
                    </TiltedCardLayer>
                    <span className="gallery-signal" aria-hidden="true"><i></i> OPEN TO BUILDERS</span>
                    <span className="gallery-index" aria-hidden="true">01 <i></i> 03</span>
                  </div>
                </TiltedCard>
                <div className="gallery-controls" aria-label="Gallery controls">
                  <button className="gallery-arrow" type="button" data-direction="-1" aria-label="Previous highlight">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4-8 8 8 8" /></svg>
                  </button>
                  <div className="gallery-dots" aria-label="Choose a highlight">
                    <button className="gallery-dot is-selected" type="button" aria-label="Show highlight 1" aria-pressed="true"></button>
                    <button className="gallery-dot" type="button" aria-label="Show highlight 2" aria-pressed="false"></button>
                    <button className="gallery-dot" type="button" aria-label="Show highlight 3" aria-pressed="false"></button>
                  </div>
                  <button className="gallery-arrow" type="button" data-direction="1" aria-label="Next highlight">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" /></svg>
                  </button>
                </div>
                <span className="gallery-decoration" aria-hidden="true">G</span>
              </div>

              <aside className="hero-secondary-frame" aria-label="Community photos">
                <TiltedCard {...heroTilt}>
                  <div className={`gallery-art hero-secondary-art${communityPhotos.some((photo) => photo.image) ? " has-photo" : ""}`}>
                    <span className="art-corner art-corner-green" aria-hidden="true"></span>
                    <span className="art-corner art-corner-yellow" aria-hidden="true"></span>
                    <span className="gallery-grid" aria-hidden="true"></span>
                    <div className="gallery-hud" aria-hidden="true">
                      <span className="hud-label">GDG / TUPM</span>
                      <span className="hud-location">COMMUNITY MOMENTS <i></i></span>
                    </div>
                    <Carousel
                      items={communityPhotos}
                      baseWidth="100%"
                      aspectRatio={1.25}
                      radius={0}
                      effect="tilt"
                      indicator="dots"
                      frame={true}
                      arrows={false}
                      loop={false}
                      autoplay
                      autoplayDelay={3000}
                      pauseOnHover={false}
                      theme="dark"
                      gap={20}
                      draggable={false}
                    />
                    <span className="gallery-signal" aria-hidden="true"><i></i> IMAGE SLOT 02</span>
                  </div>
                </TiltedCard>
              </aside>
            </section>
      
            <div className="color-rule" aria-hidden="true">
              <span></span><span></span><span></span><span></span>
            </div>
      
            <section className="partners-section" aria-label="Our partners">
              <p className="partners-label">Building better, together</p>
              <div className="partner-list">
                <a className="partner-logo partner-datacamp" href="https://www.datacamp.com/" target="_blank" rel="noreferrer" aria-label="DataCamp">
                  <svg viewBox="0 0 173 36" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M42.56 27.099a5.694 5.694 0 1 1 0-11.387 5.694 5.694 0 0 1 0 11.387zm5.704-20.622v8.853a8.335 8.335 0 1 0 0 12.149v1.835h2.632V6.477h-2.632zm73.28 20.622a5.694 5.694 0 1 1 0-11.387 5.694 5.694 0 0 1 0 11.387zm8.333-5.694v-8.246h-2.631v2.171a8.334 8.334 0 0 0-11.66.243 8.333 8.333 0 0 0 0 11.663 8.334 8.334 0 0 0 11.66.243v1.835h2.632v-7.909h-.001zm20.987-7.634a1.294 1.294 0 0 1 1.109-.622h.507c1.075 0 1.947.872 1.947 1.947v14.218h-2.686V17.269c-1.239 2-5.674 9.25-7.003 11.424a1.299 1.299 0 0 1-1.108.621h-.548a1.298 1.298 0 0 1-1.298-1.298V17.238a1886.566 1886.566 0 0 0-7.31 11.954l-.074.122h-2.574v-16.16h2.684v.034l-.062 11.147 6.438-10.56a1.3 1.3 0 0 1 1.109-.622h.511c1.073 0 1.944.869 1.947 1.942 0 2.971.014 8.382.014 9.17l6.397-10.494zm-37.92 12.541a8.33 8.33 0 1 1-9.05-12.906 8.332 8.332 0 0 1 9.26 3.403l-2.524 1.312a5.533 5.533 0 1 0-.379 6.879l2.693 1.312zm51.542.8a5.694 5.694 0 0 1-5.68-5.352v-.682a5.695 5.695 0 1 1 5.684 6.035l-.004-.001zm.004-14.026a8.3 8.3 0 0 0-5.684 2.24v-2.168h-2.632V35.91h2.632v-8.4a8.331 8.331 0 0 0 10.017 1.025 8.331 8.331 0 0 0-4.333-15.45v.001zM75.277 15.68v9.938c0 .589.478 1.067 1.067 1.067h3.064v2.629h-3.062a3.7 3.7 0 0 1-3.696-3.696l-.01-9.938h-2.838v-2.56h2.838V8.702h2.635v4.427h4.672v2.55h-4.67v.001zm12.757 11.418a5.694 5.694 0 1 1 0-11.389 5.694 5.694 0 0 1 0 11.389zm5.702-13.941v2.173a8.335 8.335 0 1 0 0 12.149v1.835h2.632v-16.16l-2.632.003zM60.285 27.099a5.694 5.694 0 1 1 0-11.387 5.694 5.694 0 0 1 0 11.387zm5.702-13.941v2.171a8.335 8.335 0 1 0 0 12.149v1.835h2.63v-16.16l-2.63.005z" />
                    <path className="partner-datacamp-mark" fillRule="evenodd" clipRule="evenodd" d="M11.699 8.514v8.333L2.858 21.89V3.44l8.841 5.074zm2.861 17.507v-7.51l11.84-6.757-2.88-1.65-8.96 5.112V7.68a1.442 1.442 0 0 0-.718-1.242L3.056.256C3.027.238 2.998.224 2.97.21A2.064 2.064 0 0 0 0 2.07v21.184a2.067 2.067 0 0 0 2.971 1.865l.082-.042 8.64-4.933v6.72c.002.513.277.987.722 1.243L23.502 34.4l2.88-1.651-11.822-6.728z" />
                  </svg>
                </a>
                <a className="partner-logo partner-technomancer" href="https://technomancer.biz/" target="_blank" rel="noreferrer" aria-label="Technomancer">
                  <img
                    src="/assets/partners/technomancer.png"
                    alt="Technomancer"
                    loading="lazy"
                  />
                </a>
                <a className="partner-logo partner-github" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <img
                    src="/assets/partners/github.png"
                    alt="GitHub"
                    loading="lazy"
                  />
                </a>
              </div>
            </section>
      
            <section className="about-section content-section" id="team" data-home-image-layout="background" aria-labelledby="about-title">
              <div className="section-inner two-column">
                <div className="section-copy">
                  <h2 id="about-title">Who we are</h2>
                  <h3>Student leaders driven by <span className="text-red">passion.</span></h3>
                  <p className="section-description">
                    Google Developer Groups on Campus at the Technological University of the Philippines
                    — Manila is a community of students from any undergraduate background. We build
                    professional and personal networks in technology, explore Google developer
                    resources, and work together on solutions to local problems in a peer-to-peer
                    learning environment.
                  </p>
                  <div className="value-list" aria-label="What makes our community">
                    <span><i className="value-check" aria-hidden="true">✓</i> All programs welcome</span>
                    <span><i className="value-check" aria-hidden="true">✓</i> Learn from each other</span>
                  </div>
                  <a className="button button-dark" href="/team">
                    Meet the team <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <div className="illustration-frame illustration-team">
                  <div className="photo-placeholder photo-placeholder-team" role="img" aria-label="Placeholder for a GDGoC team photo">
                    <span className="photo-placeholder-label"><i></i> IMAGE SLOT 01</span>
                    <svg className="photo-placeholder-icon" viewBox="0 0 64 64" aria-hidden="true">
                      <rect x="7" y="13" width="50" height="39" rx="8" />
                      <circle cx="23" cy="27" r="5" />
                      <path d="m12 46 14-13 9 8 7-6 10 11" />
                    </svg>
                    <strong>Team photo goes here</strong>
                    <span className="photo-placeholder-hint">A candid moment with your community</span>
                    <span className="photo-placeholder-size">16:10 <i></i> JPG / PNG</span>
                  </div>
                </div>
              </div>
            </section>
      
            <section className="projects-section content-section" id="projects" data-home-image-layout="framed" aria-labelledby="projects-title">
              <div className="section-inner two-column reverse-on-mobile">
                <div className="illustration-frame illustration-projects">
                  <div className="photo-placeholder photo-placeholder-projects" role="img" aria-label="Placeholder for students collaborating on a project">
                    <span className="photo-placeholder-label"><i></i> IMAGE SLOT 02</span>
                    <svg className="photo-placeholder-icon" viewBox="0 0 64 64" aria-hidden="true">
                      <rect x="7" y="13" width="50" height="39" rx="8" />
                      <circle cx="23" cy="27" r="5" />
                      <path d="m12 46 14-13 9 8 7-6 10 11" />
                    </svg>
                    <strong>Project moment goes here</strong>
                    <span className="photo-placeholder-hint">Show what your team is building</span>
                    <span className="photo-placeholder-size">16:10 <i></i> JPG / PNG</span>
                  </div>
                </div>
                <div className="section-copy">
                  <h2 id="projects-title">What we do</h2>
                  <h3>Build projects together with <span className="text-blue">Junior Googlers.</span></h3>
                  <p className="section-description">
                    We bridge the gap between theory and practice. Work alongside passionate students
                    to create projects that address real needs in our community.
                  </p>
                  <p className="section-description section-description-short">
                    Explore what our members are working on and find an idea you can help bring to life.
                  </p>
                  <a className="button button-dark" href="/project">
                    Explore projects <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </section>
      
            <section className="learning-section content-section" id="learning" data-home-image-layout="wide" aria-labelledby="learning-title">
              <div className="section-inner two-column">
                <div className="section-copy">
                  <h2 id="learning-title">What you’ll get</h2>
                  <h3>
                    Get hands-on with <span className="text-red">Google technologies.</span>
                  </h3>
                  <p className="section-description">
                    Grow your skills by exploring the tools and technologies behind the products people
                    use every day. Then put what you learn into practice by building real applications
                    with the community.
                  </p>
                  <div className="technology-list" role="group" aria-label="Choose a technology to explore">
                    <button className="tech-chip is-selected" type="button" data-tech="flutter" aria-pressed="true"><i className="tech-dot dot-blue"></i> Flutter</button>
                    <button className="tech-chip" type="button" data-tech="android" aria-pressed="false"><i className="tech-dot dot-red"></i> Android</button>
                    <button className="tech-chip" type="button" data-tech="tensorflow" aria-pressed="false"><i className="tech-dot dot-green"></i> TensorFlow</button>
                    <button className="tech-chip" type="button" data-tech="cloud" aria-pressed="false"><i className="tech-dot dot-yellow"></i> Google Cloud</button>
                    <button className="tech-chip" type="button" data-tech="firebase" aria-pressed="false"><i className="tech-dot dot-blue"></i> Firebase</button>
                  </div>
                  <p className="technology-detail" aria-live="polite">Build beautiful apps for mobile, web, and desktop from one codebase.</p>
                  <a className="button button-dark" href="https://codelabs.developers.google.com/" target="_blank" rel="noreferrer">
                    Explore Codelabs <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <div className="illustration-frame illustration-learning">
                  <div className="photo-placeholder photo-placeholder-learning" role="img" aria-label="Placeholder for a GDGoC workshop or learning photo">
                    <span className="photo-placeholder-label"><i></i> IMAGE SLOT 03</span>
                    <svg className="photo-placeholder-icon" viewBox="0 0 64 64" aria-hidden="true">
                      <rect x="7" y="13" width="50" height="39" rx="8" />
                      <circle cx="23" cy="27" r="5" />
                      <path d="m12 46 14-13 9 8 7-6 10 11" />
                    </svg>
                    <strong>Workshop photo goes here</strong>
                    <span className="photo-placeholder-hint">Capture a hands-on learning session</span>
                    <span className="photo-placeholder-size">16:10 <i></i> JPG / PNG</span>
                  </div>
                </div>
              </div>
            </section>
      
            <section className="faq-section content-section" id="faqs" data-home-image-layout="wide" aria-labelledby="faq-title">
              <div className="section-inner faq-layout">
                <div className="faq-illustration">
                  <h2 id="faq-title">Questions?<br /><span>We’ve got you.</span></h2>
                  <img
                    src="/assets/faqs.png"
                    alt="Illustration of a student considering a question"
                    loading="lazy"
                  />
                </div>
                <div className="faq-list">
                  <details className="faq-item" open>
                    <summary>
                      <span>Is there a membership fee?</span>
                      <i className="faq-plus" aria-hidden="true"></i>
                    </summary>
                    <p>
                      GDGoC is a student-led, non-profit organization. There are two membership options
                      to support community initiatives: Googler Pro (₱50) and Googler Basic (₱35).
                    </p>
                  </details>
                  <details className="faq-item">
                    <summary>
                      <span>Are events held online or in person?</span>
                      <i className="faq-plus" aria-hidden="true"></i>
                    </summary>
                    <p>
                      Events may be held online or face to face, depending on the activity and what
                      works best for the community.
                    </p>
                  </details>
                  <details className="faq-item">
                    <summary>
                      <span>I’m not from TUP Manila. Can I still join?</span>
                      <i className="faq-plus" aria-hidden="true"></i>
                    </summary>
                    <p>
                      Membership is currently open to TUP Manila students. You’re welcome to follow our
                      public channels for updates and open events.
                    </p>
                  </details>
                  <a className="faq-more" href="https://gdg.community.dev/gdg-on-campus-technological-university-of-the-philippines-manila-philippines/">
                    Still curious? Find us on the GDG community page <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </section>
          </main>
      
          <footer className="site-footer" id="join">
            <div className="footer-main">
              <div className="footer-inner">
                <div className="footer-invite">
                  <p className="section-kicker"><span>Let’s make something</span></p>
                  <h2>Let’s connect<span className="text-red">!</span></h2>
                  <p>Want to be part of our community? Have something in mind?</p>
                  <div className="footer-actions">
                    <a className="button button-red" href="https://gdg.community.dev/gdg-on-campus-technological-university-of-the-philippines-manila-philippines/">
                      Join the community <span aria-hidden="true">↗</span>
                    </a>
                    <a className="button button-outline" href="https://www.facebook.com/GDGonCampusTUPManila" target="_blank" rel="noreferrer">
                      Message us
                    </a>
                  </div>
                </div>
                <div className="footer-social">
                  <p className="section-kicker"><span>Stay in the loop</span></p>
                  <h2>Keep up with us<span className="text-blue">!</span></h2>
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
                <img className="brand-mark" src="/assets/gdgoc-mark.png" alt="" aria-hidden="true" />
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
