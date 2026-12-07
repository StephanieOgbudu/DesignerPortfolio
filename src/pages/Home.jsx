import { profile, projects, services, highlightTools, currentlyBuilding } from '../content.js';
import { Footer, Tag } from '../components/Layout.jsx';
import headshot from '../assets/stephanie-headshot.jpg';

const PHOTO_ALT = 'Stephanie Ogbudu smiling, in a black and blue patterned dress';

function Project({ p, index }) {
  return (
    <article className={`project${index % 2 ? ' reverse' : ''}`}>
      <a href={`#${p.study}`} className={`project-media tile tone-${p.tile.tone}`} aria-label={`Read the ${p.title} case study`}>
        <span className="tile-num">/{String(index + 1).padStart(2, '0')}</span>
        <span className="tile-big">{p.tile.big}</span>
        <span className="tile-small">{p.tile.small}</span>
      </a>
      <div className="project-body">
        <div className="tags">{p.tags.map((t) => <Tag key={t.label} {...t} />)}</div>
        <h3 className="h-sub">{p.title}</h3>
        <span className="mono">{p.meta}</span>
        <p className="muted">{p.summary}</p>
        <a href={`#${p.study}`} className="btn btn-secondary" style={{ alignSelf: 'flex-start' }}>Read the case study →</a>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <section className="section" style={{ paddingTop: 'clamp(48px, 8vw, 112px)' }}>
        <div className="wrap">
          <div className="hero-meta">
            <img src={headshot} alt={PHOTO_ALT} className="avatar avatar-s" width="64" height="64" />
            <span className="status">{profile.availability}</span>
            <span className="eyebrow">{profile.role} · {profile.location}</span>
          </div>
          <h1 className="display-xl">
            I turn messy processes into products with <span className="accent">clarity</span>.
          </h1>
          <div className="hero-foot">
            <p className="lede">{profile.intro}</p>
            <div className="btn-row">
              <a href="#work" className="btn btn-lg btn-primary">
                View my work
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
              </a>
              <a href="#about" className="btn btn-lg btn-secondary">About me</a>
              <span className="sticker" style={{ transform: 'rotate(3deg)' }}>✦ {profile.funFact}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section band">
        <div className="wrap">
          <div className="stack-s">
            <span className="eyebrow">01 — Selected work</span>
            <h2 className="h-section">Processes, platforms and products</h2>
          </div>
          <div className="stack" style={{ gap: 32 }}>
            {projects.map((p, i) => <Project key={p.study} p={p} index={i} />)}
          </div>
          {currentlyBuilding && (
            <p className="muted"><span className="eyebrow" style={{ marginRight: 12 }}>Currently building</span>{currentlyBuilding}</p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="stack-s">
            <span className="eyebrow">02 — What I do</span>
            <h2 className="h-section">How I can help</h2>
          </div>
          <div className="grid-3">
            {services.map((s, i) => (
              <div key={s.title} className="card service">
                <span className="mono">/{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h-card">{s.title}</h3>
                <p className="muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight-top">
        <div className="wrap">
          <div className="card about-teaser">
            <img src={headshot} alt={PHOTO_ALT} className="avatar avatar-l" width="160" height="160" />
            <div className="stack">
              <span className="eyebrow">03 — About</span>
              <p className="lede" style={{ maxWidth: '62ch' }}>
                I like work that sits between people and systems: asking the questions no one has asked yet, then drawing the answer clearly enough that engineers can build it and users never have to think about it.
              </p>
              <div className="tags">{highlightTools.map((t) => <span key={t} className="tag tag-tool">{t}</span>)}</div>
              <a href="#about" style={{ fontWeight: 600, fontSize: 15 }}>More about me →</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section band" style={{ paddingBlock: 'clamp(64px, 9vw, 128px)' }}>
        <div className="cta">
          <span className="eyebrow">04 — Contact</span>
          <h2 className="display-l">Got a tangled process? Let's make it clear.</h2>
          <p className="lede muted">{profile.openTo}</p>
          <a href="#contact" className="btn btn-lg btn-sticker">✦ Say hi</a>
          {profile.email && <span className="mono muted selectable">{profile.email}</span>}
        </div>
      </section>

      <Footer tagline="designed & built with clarity" />
    </main>
  );
}
