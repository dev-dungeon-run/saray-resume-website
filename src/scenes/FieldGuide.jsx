import { ART, FUN_FACTS, INTERESTS, LANGUAGES, ORIGIN_PANELS, PROFILE, STRENGTHS } from "../data/portfolio.js";
import Goo from "../components/Goo.jsx";
import SceneHeader from "../components/SceneHeader.jsx";
import Creature from "../components/creatures/Creature.jsx";
import Doodle from "../components/Doodle.jsx";
import "./FieldGuide.css";

const LANG_CODES = { English: "en", Spanish: "es", French: "fr" };
const TAG_COLORS = ["var(--butter)", "var(--salmon)", "var(--sage)", "var(--lavender)", "var(--sky)", "var(--bubblegum)", "var(--chartreuse)"];

/** Location 2 — Saray, catalogued as a rare species in the Weirdlands field guide. */
export default function FieldGuide() {
  return (
    <section id="about" className="scene field grainy" style={{ "--scene-bg": "var(--cream)" }} aria-labelledby="about-title" tabIndex={-1}>
      <Goo variant={0} />
      <div className="field__dots dots" aria-hidden="true" />

      <div className="scene__inner">
        <SceneHeader
          id="about-title"
          kicker="now entering: the Field Guide"
          title="Field Guide, entry #001"
          intro={PROFILE.summary}
          carrier="longneck"
          carrierName="Longneck, the field researcher"
          carrierSays={["I'm the researcher. these glasses are real.", "fascinating specimen. very rare. do not tap the jar."]}
          from="right"
        />

        {/* ---------- Specimen + entry card ---------- */}
        <div className="field__entry">
          <figure className="field__jar" data-reveal="drop" style={{ "--drop-rot": "-8deg" }}>
            <div className="field__jar-lid" aria-hidden="true" />
            <div className="field__jar-glass">
              <img src={ART.portrait} alt={`Drawing of ${PROFILE.firstName}, kept in a specimen jar`} loading="lazy" />
              <span className="field__bubble field__bubble--1" aria-hidden="true" />
              <span className="field__bubble field__bubble--2" aria-hidden="true" />
              <span className="field__bubble field__bubble--3" aria-hidden="true" />
            </div>
            <figcaption className="field__jar-label">
              specimen: <strong>S.A.M.</strong>
              <br />
              handle with care
            </figcaption>
          </figure>

          <div className="field__card weird-card" data-reveal="slide" style={{ "--slide-x": "120px", "--slide-rot": "6deg" }}>
            <dl className="field__stats">
              <div>
                <dt>common name</dt>
                <dd>{PROFILE.fullName}</dd>
              </div>
              <div>
                <dt>classification</dt>
                <dd>
                  {PROFILE.role} <span className="field__latin">(codeus creativus)</span>
                </dd>
              </div>
              <div>
                <dt>trained at</dt>
                <dd>{PROFILE.school} — graduated 2026</dd>
              </div>
              <div>
                <dt>habitat</dt>
                <dd>
                  originally {PROFILE.origin} → currently {PROFILE.base}
                </dd>
              </div>
            </dl>

            <h3 className="field__subhead">known calls</h3>
            <ul className="field__calls">
              {LANGUAGES.map((l) => (
                <li key={l.name}>
                  <span className="field__call" lang={LANG_CODES[l.name]}>
                    {l.greeting}
                  </span>
                  <span className="field__call-name">{l.name}</span>
                  <span
                    className="field__meter"
                    role="meter"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={l.level}
                    aria-valuetext={l.label}
                    aria-label={`${l.name} level`}
                  >
                    <span style={{ "--level": `${l.level}%` }} />
                  </span>
                  <span className="field__call-level">{l.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------- Field notes (her About Me text) ---------- */}
        <div className="field__notes">
          <h3 className="field__subhead field__subhead--big" data-reveal="write">
            field notes
          </h3>
          <ol className="field__note-list">
            {ORIGIN_PANELS.map((n, i) => (
              <li key={n.scene} data-reveal="up" style={{ "--d": `${i * 110}ms` }}>
                <span className="field__note-num">{String(i + 1).padStart(2, "0")}</span>
                <p>
                  <em className="field__note-caption">{n.caption}</em> {n.text}
                </p>
              </li>
            ))}
            <li data-reveal="up">
              <span className="field__note-num">05</span>
              <p>
                <em className="field__note-caption">Purpose.</em> {PROFILE.tagline}
              </p>
            </li>
          </ol>
          <Doodle shape="swirl" size={64} color="var(--teal)" className="field__swirl" delay={300} />
        </div>

        {/* ---------- Behaviours + attractions ---------- */}
        <div className="field__traits">
          <div data-reveal="up">
            <h3 className="field__subhead">observed behaviours</h3>
            <ul className="field__behaviours">
              {STRENGTHS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div data-reveal="up" style={{ "--d": "150ms" }}>
            <h3 className="field__subhead">attracted to</h3>
            <ul className="field__attract">
              {INTERESTS.map((s, i) => (
                <li key={s} className="tag" style={{ "--tilt": `${[-3, 2, -1.5, 3, -2, 1][i % 6]}deg` }}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------- Fun facts as specimen tags ---------- */}
        <div className="field__quirks">
          <h3 className="field__subhead field__subhead--big" data-reveal="write">
            strange but true
          </h3>
          <ul className="field__tags">
            {FUN_FACTS.map((fact, i) => (
              <li key={fact} data-reveal="pop" style={{ "--d": `${i * 70}ms`, "--pop-rot": `${i % 2 ? 14 : -14}deg` }}>
                <p className="field__tag" style={{ "--tag": TAG_COLORS[i % TAG_COLORS.length], "--tilt": `${[-4, 3, -2, 4, -3, 2, -1][i % 7]}deg` }}>
                  {fact}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
