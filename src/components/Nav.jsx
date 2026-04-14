import './Nav.css';

export default function Nav() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav-inner">
        <a href="/" className="nav-brand" aria-label="Afterglo home">
          <img
            src="/assets/logo-white-colour-star.png"
            alt="Afterglo"
            className="nav-logo"
            width={140}
            height={36}
          />
        </a>

        <div className="nav-links" role="navigation" aria-label="Primary">
          <button onClick={() => scrollTo('projects')} className="nav-link">Projects</button>
          <button onClick={() => scrollTo('contact')} className="nav-link">Contact</button>
        </div>
      </div>
    </nav>
  );
}
