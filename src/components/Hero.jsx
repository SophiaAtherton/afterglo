import './Hero.css';

const HERO_IMAGE_POOL = [
  '/assets/geometric-01.png',
  '/assets/geometric-02.png',
  '/assets/geometric-04.png',
  '/assets/geometric-06.png',
  '/assets/geometric-07.png',
  '/assets/geometric-08.png',
];

const SHARD_POSITIONS = [
  { id: 1, top: '5%',  left: '-8%',  size: 180, rot: 15,  color: 'warm' },
  { id: 2, top: '2%',  right: '5%',  size: 140, rot: -25, color: 'pink' },
  { id: 3, top: '45%', left: '-3%',  size: 100, rot: 40,  color: 'purple' },
  { id: 4, top: '60%', right: '8%',  size: 240, rot: -10, color: 'warm' },
  { id: 5, top: '10%', left: '55%',  size: 80,  rot: 55,  color: 'pink' },
  { id: 6, top: '75%', left: '40%',  size: 120, rot: -45, color: 'purple' },
  { id: 7, top: '30%', right: '-5%', size: 110, rot: 30,  color: 'warm' },
  { id: 8, top: '85%', left: '10%',  size: 70,  rot: -60, color: 'pink' },
];

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
  <section id="hero" className="hero">
  <div className="hero-bg-glow" />
  {/* Center decorative ring (transparent center, colored rings) */}
  <div className="hero-ring-center" aria-hidden="true" />

  {/* Decorative shards scattered around */}
      <div className="hero-shards" aria-hidden="true">
        {SHARD_POSITIONS.map((s) => {
          // map numeric size to a coarse size class (keeps earlier sizes but
          // also allows the shared .shard size CSS to apply responsively)
          const sizeClass = s.size >= 240 ? 'shard-2xl'
            : s.size >= 160 ? 'shard-xl'
            : s.size >= 96 ? 'shard-lg'
            : s.size >= 64 ? 'shard-md'
            : 'shard-sm';

          const isBlur = s.blur === true || s.color === 'blur';

          return (
            <span
              key={s.id}
              className={`shard hero-shard shard-${s.color} ${sizeClass} ${isBlur ? 'shard-blur' : ''}`}
              style={{
                top: s.top,
                left: s.left,
                right: s.right,
                width: `${s.size}px`,
                height: `${s.size * 1.35}px`,
                transform: `rotate(${s.rot}deg)`,
              }}
            >
              <img
                src={HERO_IMAGE_POOL[(s.id - 1) % HERO_IMAGE_POOL.length]}
                alt={`hero-shard-${s.id}`}
                aria-hidden="true"
              />
              <span className="shard-overlay" />
            </span>
          );
        })}
      </div>

      {/* Background shard images from Figma */}
      <img
        src="https://cdn.codia.ai/figma/Zv3QMnQHTS2c1JRkM2S14Z/img-a6ba12f91b0ba766.png"
        alt=""
        className="hero-img hero-img-left"
        aria-hidden="true"
      />
      <img
        src="https://cdn.codia.ai/figma/Zv3QMnQHTS2c1JRkM2S14Z/img-17137916405bc7b8.png"
        alt=""
        className="hero-img hero-img-right"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="hero-content">
        <h1 className="hero-heading">
          <span className="hh-line hh-small">Take a</span>
          <span className="hh-line hh-large">Step</span>
          <span className="hh-line hh-medium">Out Of</span>
          <span className="hh-line hh-small">the</span>
          <span className="hh-line hh-large">Ordinary</span>
        </h1>

        <div className="hero-cta-row">
          <button className="hero-cta-text" onClick={scrollToProjects}>
            Jump to our projects
          </button>
          <div className="hero-preview-cards">
            <div className="hero-preview-card">
              <img
                src="https://cdn.codia.ai/figma/Zv3QMnQHTS2c1JRkM2S14Z/img-fad445645c62ea8b.png"
                alt="Project preview 1"
              />
            </div>
            <div className="hero-preview-card">
              <img
                src="https://cdn.codia.ai/figma/Zv3QMnQHTS2c1JRkM2S14Z/img-eea571369b5f87b0.png"
                alt="Project preview 2"
              />
            </div>
            <button className="hero-arrow" onClick={scrollToProjects} aria-label="Next">
              <svg width="12" height="22" viewBox="0 0 12 22" fill="none">
                <path d="M1 1L11 11L1 21" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
