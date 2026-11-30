import { ART, FUN_FACTS, INTERESTS, LANGUAGES, ORIGIN_PANELS, PROFILE, STRENGTHS } from "../data/portfolio.js";
import SectionHead from "../components/SectionHead.jsx";
import "./About.css";

// Her About text, from the data file
const [origin, school, cultures, peace] = ORIGIN_PANELS.map((p) => p.text);

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container">
        <SectionHead
          id="about-title"
          index="01"
          label="About"
          title={
            <>
              Between cultures, <span className="serif">between disciplines.</span>
            </>
          }
        />

        <div className="about__layout">
          {/* ---------- Portrait ---------- */}
          <figure className="about__portrait" data-reveal="up">
            <div className="about__frame">
              <img src={ART.portrait} alt={`Drawing of ${PROFILE.firstName}`} width="900" height="1125" loading="lazy" />
            </div>
            <figcaption>
              <span>Fig. 01</span>
              <span>Portrait, drawn</span>
            </figcaption>
          </figure>

          {/* ---------- Text ---------- */}
          <div className="about__body">
            <blockquote className="about__quote" data-reveal="up">
              &ldquo;{cultures}&rdquo;
            </blockquote>

            <div className="about__copy" data-reveal="up" style={{ "--d": "80ms" }}>
              <p>
                {origin} {school}
              </p>
              <p>
                {peace} {PROFILE.tagline}
              </p>
            </div>

            <dl className="about__facts" data-reveal="up" style={{ "--d": "140ms" }}>
              <div>
                <dt>Origin</dt>
                <dd>{PROFILE.origin}</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{PROFILE.base}</dd>
              </div>
              <div className="about__facts-wide">
                <dt>Languages</dt>
                <dd>
                  <ul className="about__langs">
                    {LANGUAGES.map((l) => (
                      <li key={l.name}>
                        <strong>{l.name}</strong>
                        <span>{l.label}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <div className="about__lists">
              <div data-reveal="up">
                <h3 className="about__list-title">Strengths</h3>
                <ol className="about__strengths">
                  {STRENGTHS.map((s, i) => (
                    <li key={s}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <div data-reveal="up" style={{ "--d": "80ms" }}>
                <h3 className="about__list-title">Interests</h3>
                <ul className="about__interests">
                  {INTERESTS.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="about__offclock" data-reveal="up">
              <h3 className="about__list-title">Off the clock</h3>
              <ul>
                {FUN_FACTS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
