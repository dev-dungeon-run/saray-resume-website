import { FaMapMarkerAlt, FaLaptopCode, FaMoon, FaStar } from "react-icons/fa";
import { ART, INTERESTS, ORIGIN_PANELS, PROFILE, STRENGTHS, LANGUAGES } from "../data/portfolio.js";
import ChapterHeader from "../components/ChapterHeader.jsx";
import Doodle from "../components/Doodle.jsx";
import { useTilt } from "../lib/useTilt.js";
import "./Origin.css";

/** Small CSS/SVG "illustrations" for each story panel. */
function Scene({ type }) {
  switch (type) {
    case "origin":
      return (
        <div className="scene scene--origin speedlines" aria-hidden="true">
          <FaMapMarkerAlt className="scene__icon scene__icon--pin" />
          <span className="scene__label">Georgia, USA</span>
        </div>
      );
    case "school":
      return (
        <div className="scene scene--school halftone" aria-hidden="true">
          <FaLaptopCode className="scene__icon" />
          <span className="mini-bubble scene__code">&lt;hello world /&gt;</span>
          <span className="scene__label">La Salle Bajío</span>
        </div>
      );
    case "cultures":
      return (
        <div className="scene scene--cultures" aria-hidden="true">
          <span className="scene__hello bubble">Hello!</span>
          <span className="scene__hola bubble bubble--right">¡Hola!</span>
        </div>
      );
    case "peace":
      return (
        <div className="scene scene--peace" aria-hidden="true">
          <FaMoon className="scene__icon scene__icon--moon" />
          <span className="scene__breath thought">…breathe…</span>
          <FaStar className="scene__twinkle scene__twinkle--1" />
          <FaStar className="scene__twinkle scene__twinkle--2" />
        </div>
      );
    default:
      return null;
  }
}

export default function Origin() {
  const tilt = useTilt(6);

  return (
    <section id="origin" className="chapter origin newsprint" aria-labelledby="origin-title" tabIndex={-1}>
      <div className="chapter__inner">
        <ChapterHeader number="1" title="Origin Story" id="origin-title" kicker={PROFILE.summary} sfx="WHOOSH!" />

        {/* Four story panels, laid out like a comic page */}
        <ol className="origin__page">
          {ORIGIN_PANELS.map((panel, i) => (
            <li key={panel.scene} className={`origin__cell origin__cell--${i + 1}`} data-reveal="wipe" style={{ "--d": `${i * 120}ms` }}>
              <article className="origin__panel panel">
                <p className="origin__caption caption">{panel.caption}</p>
                <Scene type={panel.scene} />
                <p className="origin__text">{panel.text}</p>
              </article>
            </li>
          ))}
        </ol>

        {/* Character file: strengths + interests */}
        <div className="origin__file-wrap" data-reveal="up">
          <article className="origin__file panel" {...tilt}>
            <div className="origin__file-stamp" aria-hidden="true">
              Top Secret-ish
            </div>

            <header className="origin__file-head">
              <img src={ART.portrait} alt="" className="origin__file-photo" loading="lazy" width="120" height="150" />
              <div>
                <h3 className="origin__file-title">Character File</h3>
                <dl className="origin__stats">
                  <div>
                    <dt>Name</dt>
                    <dd>{PROFILE.fullName}</dd>
                  </div>
                  <div>
                    <dt>Class</dt>
                    <dd>{PROFILE.role}</dd>
                  </div>
                  <div>
                    <dt>Origin</dt>
                    <dd>{PROFILE.origin}</dd>
                  </div>
                  <div>
                    <dt>Base</dt>
                    <dd>{PROFILE.base}</dd>
                  </div>
                  <div>
                    <dt>Speaks</dt>
                    <dd>{LANGUAGES.map((l) => l.name).join(" · ")}</dd>
                  </div>
                </dl>
              </div>
            </header>

            <div className="origin__lists">
              <div>
                <h4 className="origin__list-title c-red">Abilities</h4>
                <ul className="origin__list">
                  {STRENGTHS.map((s) => (
                    <li key={s}>
                      <FaStar aria-hidden="true" /> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="origin__list-title c-blue">Interests</h4>
                <ul className="origin__list origin__list--interests">
                  {INTERESTS.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
          <Doodle shape="arrow" size={90} className="origin__arrow" delay={300} />
          <span className="mini-bubble origin__psst" aria-hidden="true">psst… that's me</span>
        </div>
      </div>
    </section>
  );
}
