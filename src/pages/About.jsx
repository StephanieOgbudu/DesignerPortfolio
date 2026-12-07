import { profile, bio, experience, toolkit, education, certifications } from '../content.js';
import { Footer, ContactLinks } from '../components/Layout.jsx';
import portrait from '../assets/stephanie-portrait.jpg';

export default function About() {
  return (
    <main>
      <section className="section">
        <div className="wrap split" style={{ alignItems: 'flex-start', flexDirection: 'row' }}>
          <div style={{ flex: '5 1 340px' }}>
            <img src={portrait} alt="Stephanie Ogbudu leaning on a wooden stool, in a black and blue patterned dress against a warm brown backdrop" className="portrait" width="1333" height="2000" />
          </div>
          <div className="stack-l" style={{ flex: '7 1 480px' }}>
            <span className="eyebrow">About me</span>
            <h1 className="display-l">Between people and <span className="accent">systems</span>.</h1>
            <p className="lede">{bio[0]}</p>
            {bio.slice(1).map((p) => <p key={p} className="muted prose">{p}</p>)}
            <div className="btn-row">
              {profile.cvUrl && <a href={profile.cvUrl} className="btn btn-secondary">Download CV</a>}
              <span className="sticker" style={{ transform: 'rotate(-3deg)' }}>✦ {profile.funFact2}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight-top">
        <div className="wrap split" style={{ flexDirection: 'row' }}>
          <div className="stack-l" style={{ flex: '7 1 480px' }}>
            <span className="eyebrow">01 — Experience</span>
            <ul className="exp-list">
              {experience.map((x) => (
                <li key={x.role}>
                  <div className="exp-head">
                    <div className="stack-s" style={{ gap: 0 }}>
                      <span className="exp-role">{x.role}</span>
                      <span className="muted">{x.org}</span>
                    </div>
                    <span className="mono">{x.dates}</span>
                  </div>
                  {x.points.length > 1 && <ul className="bullets">{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
                  {x.points.length === 1 && <p className="muted prose">{x.points[0]}</p>}
                </li>
              ))}
            </ul>
          </div>
          <div className="stack" style={{ flex: '5 1 320px', gap: 20 }}>
            <span className="eyebrow">02 — Toolkit</span>
            {toolkit.map((g) => (
              <div key={g.group} className="stack-s">
                <span style={{ fontWeight: 600, fontSize: 15 }}>{g.group}</span>
                <div className="tags">{g.items.map((t) => <span key={t} className="tag tag-tool">{t}</span>)}</div>
              </div>
            ))}
            <span className="eyebrow" style={{ marginTop: 16 }}>03 — Education &amp; certifications</span>
            <div><strong>{education.degree}</strong><br /><span className="muted">{education.detail}</span></div>
            <ul className="bullets" style={{ gap: 4, fontSize: 15 }}>
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="section band">
        <div className="wrap">
          <div className="stack" style={{ gap: 20, maxWidth: 720 }}>
            <span className="eyebrow">04 — Contact</span>
            <h2 className="h-section">Say hi.</h2>
            <p className="muted" style={{ maxWidth: '56ch' }}>
              I'm open to remote contract and freelance work: requirements and process analysis (BRDs, SOPs, process maps, UAT) and wireframes and UX for products. Based in Abuja, working with teams worldwide.
            </p>
            <div className="contact-links"><ContactLinks /></div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
