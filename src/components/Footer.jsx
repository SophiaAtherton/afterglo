import './Footer.css';

export default function Footer() {

  return (
    <footer className="footer" id="contact">
      <div className="footer-shards" aria-hidden="true">
        <img src="/assets/geometric-01.png" alt="shard" className="foot-shard foot-shard-1" />
        <img src="/assets/geometric-02.png" alt="shard" className="foot-shard foot-shard-2" />
        <img src="/assets/geometric-04.png" alt="shard" className="foot-shard foot-shard-3" />
        <img src="/assets/geometric-06.png" alt="shard" className="foot-shard foot-shard-4" />
      </div>

      <div className="footer-content">
        <div className="footer-contact">
          <h2 className="footer-heading">Get in touch</h2>
          <a href="mailto:hello@afterglo.co" className="footer-email">
            hello@afterglo.co
          </a>
        </div>
        {/* Back-to-top button removed per request */}
      </div>

      <div className="footer-bottom">
        <span className="footer-copy">
          &copy; 2026 Afterglo Collective. All rights reserved.
        </span>
        <div className="footer-brand">
          <a href="/" aria-label="Afterglo home" className="footer-logo-link">
            <img src="/assets/logo-white-colour-star.png" alt="Afterglo logo" className="footer-logo" />
          </a>
        </div>
      </div>
    </footer>
  );
}
