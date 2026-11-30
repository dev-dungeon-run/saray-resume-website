import { ART, FUN_FACTS, LANGUAGES } from "../data/portfolio.js";
import ChapterHeader from "../components/ChapterHeader.jsx";
import Doodle from "../components/Doodle.jsx";
import "./Bubbles.css";

// Each thought floats at its own depth as you scroll
const FLOAT_SPEEDS = [0.06, -0.05, 0.1, -0.08, 0.04, -0.1, 0.08];

export default function Bubbles() {
  return (
    <section id="bubbles" className="chapter bubbles halftone" aria-labelledby="bubbles-title" tabIndex={-1}>
      <div className="chapter__inner">
        <ChapterHeader
          number="5"
          title="Speech & Thought Bubbles"
          id="bubbles-title"
          kicker="What I say (in three languages), and the things I think about when nobody's reading."
          sfx="CHAT!"
        />

        {/* ---------- Speech: languages ---------- */}
        <h3 className="bubbles__subhead caption">Speech bubbles · Languages</h3>
        <ul className="bubbles__languages">
          {LANGUAGES.map((lang, i) => (
            <li key={lang.name} data-reveal="pop" style={{ "--d": `${i * 140}ms`, "--pop-rot": `${i % 2 ? 14 : -14}deg` }}>
              <article className={`lang bubble c-${lang.color}`}>
                <p className="lang__greeting" lang={lang.name === "Spanish" ? "es" : lang.name === "French" ? "fr" : "en"}>
                  {lang.greeting}
                </p>
                <h4 className="lang__name">{lang.name}</h4>
                <div
                  className="lang__meter"
                  role="meter"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={lang.level}
                  aria-valuetext={lang.label}
                  aria-label={`${lang.name} level`}
                >
                  <span style={{ "--level": `${lang.level}%` }} />
                </div>
                <p className="lang__label">{lang.label}</p>
              </article>
            </li>
          ))}
        </ul>

        {/* ---------- Thoughts: fun facts ---------- */}
        <h3 className="bubbles__subhead caption">Thought bubbles · Fun facts</h3>
        <div className="bubbles__thoughts">
          <figure className="bubbles__cat panel" data-reveal="ink">
            <img src={ART.catGirl} alt="" loading="lazy" decoding="async" />
            <figcaption className="mini-bubble bubbles__achoo">ACHOO!</figcaption>
          </figure>

          <ul className="bubbles__facts">
            {FUN_FACTS.map((fact, i) => (
              <li
                key={fact}
                className="bubbles__fact"
                data-parallax={FLOAT_SPEEDS[i % FLOAT_SPEEDS.length]}
                data-reveal="pop"
                style={{ "--d": `${i * 80}ms` }}
              >
                <p className="thought" style={{ "--rot": `${i % 2 ? 2 : -2}deg` }}>
                  {fact}
                </p>
              </li>
            ))}
          </ul>
          <Doodle shape="heart" color="var(--red)" size={56} className="bubbles__heart" delay={500} />
          <Doodle shape="swirl" color="var(--ink)" size={70} className="bubbles__swirl" delay={700} />
        </div>
      </div>
    </section>
  );
}
