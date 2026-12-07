import { profile } from '../content.js';

export function Nav({ page }) {
  return (
    <header className="header">
      <nav className="nav" aria-label="Main">
        <a href="#" className="brand">{profile.name}</a>
        <div className="nav-links">
          <a href="#work" className={page === 'home' || page === 'case' ? 'active' : ''}>Work</a>
          <a href="#about" className={page === 'about' ? 'active' : ''}>About</a>
          <a href="#contact">Contact</a>
          {profile.cvUrl && (
            <a href={profile.cvUrl} className="btn btn-secondary" style={{ marginLeft: 8 }}>Download CV</a>
          )}
        </div>
      </nav>
    </header>
  );
}

// Only channels that actually exist are rendered.
export function ContactLinks() {
  return (
    <>
      {profile.email && <a href={`mailto:${profile.email}`} className="selectable">{profile.email}</a>}
      {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
      {profile.dribbble && <a href={profile.dribbble}>Dribbble</a>}
    </>
  );
}

export function Footer({ tagline }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© 2026 {profile.name}{tagline ? ` · ${tagline}` : ''}</span>
        <div className="footer-links"><ContactLinks /></div>
      </div>
    </footer>
  );
}

export function Tag({ label, tone }) {
  return <span className={`tag tag-${tone}`}>{label}</span>;
}
