export const metadata = {
  title: "Member Sign In — GDGoC TUP Manila",
  description: "Sign in to your GDGoC TUP Manila member account.",
};

export default function LoginPage() {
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
          <a className="nav-link" href="/project">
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
          <a className="nav-link nav-link-mobile is-active" href="/login" aria-current="page">Sign in</a>
        </nav>

        <div className="header-actions">
          <a className="sign-in is-active" href="/login" aria-current="page">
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
        </div>
      </header>

      <main className="login-page">
        <section className="login-card" aria-labelledby="login-title">
          <div className="login-card-heading">
            <p className="section-kicker">
              <span>GDGoC TUP Manila member portal</span>
            </p>
            <h1 id="login-title">Welcome back</h1>
            <p>Sign in with your GDGoC member ID and password.</p>
          </div>

          <form className="login-form">
            <label htmlFor="member-id">GDGoC Member ID</label>
            <input
              id="member-id"
              name="memberId"
              type="text"
              autoComplete="username"
              placeholder="Enter your member ID"
              required
            />

            <label htmlFor="member-password">Password</label>
            <input
              id="member-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
            />

            <button className="button button-red login-submit" type="submit" disabled>
              Sign in
            </button>
            <p className="login-status" role="status" aria-live="polite"></p>
          </form>

          <a className="login-back-link" href="/">
            <span aria-hidden="true">←</span> Back to home
          </a>
        </section>

        <section
          className="login-slideshow"
          aria-label="GDGoC event and community photos"
          aria-roledescription="carousel"
        >
          <div
            className="login-slide login-slide-events is-active"
            role="group"
            aria-roledescription="slide"
            aria-label="1 of 3: Community events"
            aria-hidden="false"
          >
            <div className="login-slide-placeholder">
              <span>slide show pics dito</span>
            </div>
          </div>
          <div
            className="login-slide login-slide-workshops"
            role="group"
            aria-roledescription="slide"
            aria-label="2 of 3: Workshops and learning"
            aria-hidden="true"
          >
            <div className="login-slide-placeholder">
              <span>slide show pics dito</span>
            </div>
          </div>
          <div
            className="login-slide login-slide-community"
            role="group"
            aria-roledescription="slide"
            aria-label="3 of 3: Meet the community"
            aria-hidden="true"
          >
            <div className="login-slide-placeholder">
              <span>slide show pics dito</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
