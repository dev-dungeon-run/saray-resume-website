import { FaArrowDown, FaFileDownload } from "react-icons/fa";
import { ART, CHAPTERS, CONTACT, DEV_JOBS, LANGUAGES, PROFILE } from "../data/portfolio.js";
import { scrollToChapter } from "../lib/motion.js";
import Critter from "../components/Critter.jsx";
import Doodle from "../components/Doodle.jsx";
import HiddenCritter from "../components/HiddenCritter.jsx";
import "./Opening.css";

const LETTER_COLORS = ["var(--tomato)", "var(--mustard)", "var(--mint)", "var(--pink)", "var(--sky)"];
const currentJob = DEV_JOBS.find((j) => j.current);

/** Page 01 — the opening spread of the sketchbook. */
export default function Opening() {
  const letters = [...PROFILE.firstName.toUpperCase()];

  return (
    <section id="cover" className="opening" aria-labelledby="cover-title" tabIndex={-1}>
      <div className="opening__sheet paper-plain grain">
        {/* ---------- Sky: clouds, rainbow, stars (slow parallax) ---------- */}
        <div className="opening__sky" aria-hidden="true">
          <div className="opening__rainbow" data-parallax="0.12">
            <svg viewBox="0 0 220 110" data-reveal="draw" style={{ "--d": "700ms" }}>
              <path d="M14 104 C 18 40 70 12 112 12 C 160 12 204 44 206 104" stroke="var(--tomato)" strokeWidth="12" fill="none" strokeLinecap="round" pathLength="600" style={{ "--len": 600 }} />
              <path d="M32 104 C 36 54 74 30 112 30 C 152 30 186 56 188 104" stroke="var(--mustard)" strokeWidth="12" fill="none" strokeLinecap="round" pathLength="600" style={{ "--len": 600 }} />
              <path d="M50 104 C 54 66 80 48 112 48 C 146 48 168 68 170 104" stroke="var(--pink)" strokeWidth="12" fill="none" strokeLinecap="round" pathLength="600" style={{ "--len": 600 }} />
            </svg>
          </div>
          <span className="opening__dot opening__dot--1" data-parallax="0.25" />
          <span className="opening__dot opening__dot--2" data-parallax="0.18" />
          <span className="opening__dot opening__dot--3" data-parallax="0.3" />
          <Doodle shape="sparkle" size={34} className="opening__spark opening__spark--1" delay={1200} />
          <Doodle shape="sparkle" size={22} className="opening__spark opening__spark--2" delay={1400} />
          <Doodle shape="star" size={26} color="var(--mustard)" className="opening__spark opening__spark--3" delay={1600} />
        </div>

        <Critter
          kind="gloom"
          name="Gloom the raincloud"
          says="rain instantly improves her mood. mine too."
          size={110}
          className="opening__gloom"
          style={{ "--rot": "-4deg" }}
        />
        <Critter
          kind="blink"
          name="Blink the one-eyed bird"
          says="i'm watching you scroll 👀"
          size={96}
          side="left"
          className="opening__blink"
          style={{ "--blink-delay": "1.3s" }}
        />

        {/* ---------- Name block ---------- */}
        <div className="opening__intro">
          <p className="opening__hello note" data-reveal="write">
            hi! my name is…
          </p>

          <h1 id="cover-title" className="opening__name" aria-label={PROFILE.fullName}>
            {letters.map((ch, i) => (
              <span key={i} className="opening__letter-slot" data-reveal="drop" style={{ "--d": `${200 + i * 110}ms`, "--drop-rot": `${i % 2 ? 14 : -14}deg` }}>
                <span
                  className="opening__letter"
                  aria-hidden="true"
                  style={{ "--c": LETTER_COLORS[i % LETTER_COLORS.length], "--rot": `${[-6, 4, -3, 7, -5][i % 5]}deg` }}
                >
                  {ch}
                </span>
              </span>
            ))}
          </h1>

          <p className="opening__fullname" data-reveal="write" style={{ "--d": "900ms" }} aria-hidden="true">
            {PROFILE.middleName} {PROFILE.lastName}
          </p>

          <p className="opening__role" data-reveal="up" style={{ "--d": "1200ms" }}>
            <span className="marker" style={{ "--mk-d": "1.5s" }}>
              {PROFILE.role}
            </span>{" "}
            who loves art, language learning &amp; psychological thrillers.
          </p>

          <p className="opening__langs note" data-reveal="write" style={{ "--d": "1700ms" }}>
            (speaks {LANGUAGES.length} languages!)
          </p>

          <div className="opening__actions" data-reveal="up" style={{ "--d": "1400ms" }}>
            <button type="button" className="doodle-btn" onClick={() => scrollToChapter("about")}>
              flip the page <FaArrowDown aria-hidden="true" />
            </button>
            <button type="button" className="doodle-btn doodle-btn--pink" onClick={() => scrollToChapter("projects")}>
              see my projects
            </button>
            <a className="doodle-btn doodle-btn--paper" href={CONTACT.cv.href} download={CONTACT.cv.fileName}>
              <FaFileDownload aria-hidden="true" /> CV
            </a>
          </div>

          <Critter
            kind="inky"
            name="Inky the ink blot"
            says="hiii!! welcome to her sketchbook ✿"
            size={120}
            className="opening__inky"
          />
        </div>

        {/* ---------- Polaroid + margin notes ---------- */}
        <div className="opening__photo-area">
          <figure className="opening__polaroid" data-reveal="drop" style={{ "--d": "500ms", "--drop-rot": "14deg" }}>
            <div className="opening__polaroid-inner">
              <span className="tape tape--mint opening__tape" />
              <img src={ART.portrait} alt={`Drawing of ${PROFILE.firstName}`} width="900" height="1125" fetchPriority="high" />
              <figcaption className="note note--ink">me, but drawn ♡</figcaption>
            </div>
          </figure>

          <p className="opening__annot opening__annot--grad note" data-reveal="write" style={{ "--d": "1700ms" }}>
            graduated 2026! ✓
          </p>
          <Doodle shape="arrow" size={70} color="var(--tomato)" className="opening__arrow opening__arrow--grad" delay={1900} />

          <p className="opening__annot opening__annot--job note note--blue" data-reveal="write" style={{ "--d": "2100ms" }}>
            now building things
            <br />@ {currentJob?.company}
          </p>

          <p className="opening__annot opening__annot--from note note--ink" data-reveal="write" style={{ "--d": "2500ms" }}>
            {PROFILE.origin} → {PROFILE.base}
          </p>

        </div>

        {/* ---------- Sticky-note contents ---------- */}
        <nav className="opening__contents sticky" aria-label="Contents" data-reveal="drop" style={{ "--d": "1600ms", "--drop-rot": "-12deg" }}>
          <p className="opening__contents-title">inside this book:</p>
          <ol>
            {CHAPTERS.filter((c) => c.id !== "cover").map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => scrollToChapter(c.id)}>
                  <span>p.{c.page}</span> {c.label}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        {/* ---------- Ground ---------- */}
        <Critter
          kind="housey"
          name="Housey the little house"
          says="home is wherever the code compiles."
          size={104}
          className="opening__housey"
        />
        <Critter
          kind="noodle"
          name="Noodle the caterpillar"
          says="i'm a bug! (don't worry, not in her code)"
          size={120}
          side="left"
          className="opening__noodle"
        />

        <p className="opening__scroll note note--ink" aria-hidden="true">
          psst… scroll to turn the page
        </p>
        <Doodle shape="arrow-down" size={48} className="opening__scroll-arrow" delay={2600} />

        <HiddenCritter id="opening" kind="pip" edge="bottom" size={70} style={{ left: "42%" }} />
      </div>
    </section>
  );
}
