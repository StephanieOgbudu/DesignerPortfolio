import { caseStudies, projects } from '../content.js';
import { Footer } from '../components/Layout.jsx';

const titleOf = (id) => projects.find((p) => p.study === id)?.title ?? '';

function Figure({ f }) {
  if (!f.src) return null; // no real image yet → nothing shown
  return (
    <figure>
      <img src={f.src} alt={f.label} style={{ borderRadius: 20, width: '100%' }} />
      <figcaption>{f.caption}</figcaption>
    </figure>
  );
}

export default function CaseStudy({ id }) {
  const cs = caseStudies[id];
  return (
    <main>
      <section className="section" style={{ paddingBottom: 48, paddingTop: 'clamp(40px, 6vw, 80px)' }}>
        <div className="wrap" style={{ gap: 24 }}>
          <a href="#work" className="mono" style={{ textDecoration: 'none' }}>← Back to work</a>
          <span className="eyebrow">{cs.eyebrow}</span>
          <h1 className="display-l" style={{ maxWidth: '20ch' }}>{cs.title}</h1>
          <p className="muted" style={{ maxWidth: '44ch', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 26, lineHeight: 1.3 }}>{cs.summary}</p>
        </div>
      </section>

      <section className="section tight-top" style={{ paddingBottom: cs.heroSrc ? 48 : undefined }}>
        <div className="wrap">
          <dl className="card meta-grid">
            {cs.meta.map((m) => (
              <div key={m.label} className="stack-s" style={{ gap: 6 }}>
                <dt className="eyebrow">{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {cs.heroSrc && (
        <section className="section tight-top">
          <figure className="wrap" style={{ margin: '0 auto', gap: 8 }}>
            <img src={cs.heroSrc} alt={cs.heroCaption} style={{ borderRadius: 28, width: '100%' }} />
            <figcaption className="mono">{cs.heroCaption}</figcaption>
          </figure>
        </section>
      )}

      <section className="section tight-top">
        <div className="narrow">
          {cs.sections.map((s) => {
            const figs = (s.figures || []).filter((f) => f.src);
            return (
              <div key={s.eyebrow} className="stack">
                <span className="eyebrow">{s.eyebrow}</span>
                <h2 className="h-sub">{s.title}</h2>
                <p className="prose">{s.body}</p>
                {figs.length > 0 && <div className="figures">{figs.map((f) => <Figure key={f.label} f={f} />)}</div>}
              </div>
            );
          })}

          <blockquote className="quote">“{cs.quote.text}”<footer>— {cs.quote.by}</footer></blockquote>

          <div className="stack">
            <span className="eyebrow">{cs.outcome.eyebrow}</span>
            <h2 className="h-sub">{cs.outcome.title}</h2>
            {cs.outcome.stats && (
              <div className="stats">
                {cs.outcome.stats.map((s) => (
                  <div key={s.label} className="stat"><strong>{s.value}</strong><span>{s.label}</span></div>
                ))}
              </div>
            )}
            {cs.outcome.note && <p className="prose muted">{cs.outcome.note}</p>}
          </div>

          <div className="stack">
            <span className="eyebrow">{cs.reflection.eyebrow}</span>
            <h2 className="h-sub">{cs.reflection.title}</h2>
            <p className="prose">{cs.reflection.body}</p>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap next">
          <div className="stack-s">
            <span className="eyebrow">Next case study</span>
            <span className="h-section">{titleOf(cs.next)}</span>
          </div>
          <a href={`#${cs.next}`} className="btn btn-lg btn-primary">Read it →</a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
