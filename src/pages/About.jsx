import { ART, FUN_FACTS, INTERESTS, LANGUAGES, ORIGIN_PANELS, PROFILE, STRENGTHS } from "../data/portfolio.js";
import Page from "../components/Page.jsx";
import Critter from "../components/Critter.jsx";
import Doodle from "../components/Doodle.jsx";
import HiddenCritter from "../components/HiddenCritter.jsx";
import "./About.css";

// Words to swipe with a highlighter in each journal paragraph
const HIGHLIGHTS = ["Georgia", "graduated in 2026", "communication and language", "inner peace"];
const MARKERS = ["marker", "marker marker--pink", "marker marker--mint", "marker marker--blue"];
const LANG_CRITTERS = ["inky", "pip", "blink"];
const FACT_COLORS = ["#fff", "var(--blush)", "#fbe9b0", "#cdeee4", "var(--powder)", "#e3d9f6", "#fff"];

/** Wraps `phrase` (if found) in a highlighter span. */
function highlight(text, phrase, className) {
  const at = text.indexOf(phrase);
  if (at === -1) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className={className}>{phrase}</span>
      {text.slice(at + phrase.length)}
    </>
  );
}

/** Page 02 — a personal journal page. */
export default function About() {
  return (
    <Page id="about" number="02" title="about me" paper="lined" kicker="(the short version, written in pen so I can't erase it)">
      <div className="about__spread">
        {/* ---------- Journal entry with margin notes ---------- */}
        <div className="about__journal">
          <p className="about__dear note note--ink" data-reveal="write">
            Dear reader,
          </p>

          {ORIGIN_PANELS.map((entry, i) => (
            <div key={entry.scene} className="about__entry" data-reveal="up" style={{ "--d": `${i * 120}ms` }}>
              <p className="about__margin note" style={{ "--tilt": `${i % 2 ? 3 : -4}deg` }}>
                {entry.caption}
              </p>
              <p className="about__text">{highlight(entry.text, HIGHLIGHTS[i], MARKERS[i])}</p>
            </div>
          ))}

          <div className="about__entry" data-reveal="up">
            <p className="about__margin note note--blue" style={{ "--tilt": "-3deg" }}>
              the point:
            </p>
            <p className="about__text">
              <span className="marker">{PROFILE.tagline}</span>
            </p>
          </div>

          <p className="about__sign note note--ink" data-reveal="write">
            — {PROFILE.firstName} ♡
          </p>
          <Doodle shape="heart" size={44} color="var(--tomato)" className="about__heart" delay={300} />
        </div>

        {/* ---------- Index card: strengths + interests ---------- */}
        <aside className="about__card-wrap scrap-shadow" data-reveal="drop" style={{ "--drop-rot": "10deg" }} aria-label="Strengths and interests">
          <span className="tape tape--dots about__card-tape" />
          <div className="about__card paper-grid scrap">
            <h3 className="about__card-title">good at:</h3>
            <ul className="about__checks">
              {STRENGTHS.map((s, i) => (
                <li key={s} data-reveal="up" style={{ "--d": `${200 + i * 90}ms` }}>
                  <svg className="about__check" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="2" y="3" width="18" height="18" rx="3" fill="none" stroke="var(--ink)" strokeWidth="2" />
                    <path d="M6 12 L11 17 L22 2" fill="none" stroke="var(--tomato)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="100" />
                  </svg>
                  {s}
                </li>
              ))}
            </ul>

            <h3 className="about__card-title">into:</h3>
            <ul className="about__interests">
              {INTERESTS.map((s, i) => (
                <li key={s} className="sticker" style={{ "--tilt": `${[-3, 2, -1, 3, -2, 1][i % 6]}deg` }}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* ---------- Languages: critters saying hi ---------- */}
      <div className="about__langs">
        <h3 className="about__subhead note note--ink" data-reveal="write">
          things I say:
        </h3>
        <ul className="about__lang-list">
          {LANGUAGES.map((lang, i) => (
            <li key={lang.name} className="about__lang" data-reveal="drop" style={{ "--d": `${i * 150}ms`, "--drop-rot": `${i % 2 ? 8 : -8}deg` }}>
              <p className="about__greeting say" lang={lang.name === "Spanish" ? "es" : lang.name === "French" ? "fr" : "en"}>
                {lang.greeting}
              </p>
              <Critter kind={LANG_CRITTERS[i]} name={`${lang.name} speaker`} says={`${lang.name}: ${lang.label}`} size={84} />
              <p className="about__lang-name">{lang.name}</p>
              <div
                className="about__meter"
                role="meter"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={lang.level}
                aria-valuetext={lang.label}
                aria-label={`${lang.name} level`}
              >
                <span style={{ "--level": `${lang.level}%` }} />
              </div>
              <p className="about__lang-level note note--ink">{lang.label}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Fun facts as labels around a taped drawing ---------- */}
      <div className="about__facts">
        <h3 className="about__subhead note note--ink" data-reveal="write">
          things you didn't ask about:
        </h3>

        <div className="about__facts-board">
          <figure className="about__cat" data-reveal="drop" style={{ "--drop-rot": "-10deg" }}>
            <div className="about__cat-inner">
              <span className="tape about__cat-tape" />
              <img src={ART.catGirl} alt="" loading="lazy" decoding="async" />
              <figcaption className="say about__achoo">achoo!</figcaption>
            </div>
          </figure>

          <ul className="about__fact-list">
            {FUN_FACTS.map((fact, i) => (
              <li key={fact} data-reveal="pop" style={{ "--d": `${i * 70}ms`, "--pop-rot": `${i % 2 ? 12 : -12}deg` }}>
                <p className="about__fact" style={{ "--bg": FACT_COLORS[i % FACT_COLORS.length], "--tilt": `${[-3, 2.5, -1.5, 3, -2.5, 1.5, -2][i % 7]}deg` }}>
                  {fact}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <HiddenCritter id="about" kind="noodle" edge="right" size={72} style={{ top: "38%" }} />
    </Page>
  );
}
