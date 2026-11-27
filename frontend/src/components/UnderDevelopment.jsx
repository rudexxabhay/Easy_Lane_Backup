export default function UnderDevelopment() {
  return (
    <main className="under-development" aria-labelledby="under-development-title">
      <div className="under-development__ambient" aria-hidden="true" />
      <img className="under-development__logo" src="/easylane-logo.svg" alt="EasyLane" />

      <section className="under-development__content">
        <p className="under-development__status">
          <span className="under-development__status-dot" aria-hidden="true" />
          <span>Under Development</span>
        </p>

        <h1 id="under-development-title" className="under-development__title">
          <span>We&apos;re working on</span>
          <span className="under-development__title-muted">something better.</span>
        </h1>

        <p className="under-development__description">
          Our website is currently under development.<br className="under-development__desktop-break" />
          {' '}We look forward to welcoming you back.
        </p>

        <div className="under-development__rule" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <a className="under-development__privacy-link" href="/privacy-policy">
          Privacy Policy
        </a>
      </section>

      <footer className="under-development__footer">
        <p>© 2026 EasyLane. All rights reserved.</p>
        <p>See you soon.</p>
      </footer>
    </main>
  );
}
