import './Projects.css';

const PROJECTS = [
  {
    id: 1,
    name: 'The Glass House',
    description:
      'A playful installation of light and refraction transforming public space into a living prism. Visitors walk through shifting colours and unexpected reflections.',
    location: 'Britomart Square, Auckland CBD',
    image: '/assets/placeholder.png',
  },
  {
    id: 2,
    name: 'City Bloom',
    description:
      'An interactive light garden installed across a city square, inviting people to pause, interact, and reconnect with overlooked urban spaces.',
    image: 'https://cdn.codia.ai/figma/Zv3QMnQHTS2c1JRkM2S14Z/img-6937b2437cde744c.png',
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      {/* decorative shards removed per request */}

      <div className="projects-list">
  {PROJECTS.map((p, i) => (
    <article key={p.id} className={`project-card ${i % 2 === 1 ? 'project-card-reverse' : ''} ${p.id === 1 ? 'project-card--featured' : ''}`}>
      <div className={`project-image-wrap ${p.id === 1 ? 'project-image-wrap--large' : ''}`}>
              <div className="project-shard-badge">
                <img
                  src="/assets/geometric-08.png"
                  alt=""
                  className="project-shard-img"
                  aria-hidden="true"
                />
              </div>
              <img src={p.image} alt={p.name} className="project-main-img" />
              <div className="project-name-overlay">{p.name}</div>
            </div>
            <div className="project-info">
              <p className="project-desc">{p.description}</p>
              {p.location && (
                <div className="project-location" aria-label={`Location: ${p.location}`}>
                  <span className="project-location-pin" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                    </svg>
                  </span>
                  {p.location}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
