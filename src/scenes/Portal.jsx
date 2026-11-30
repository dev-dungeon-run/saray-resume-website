import { FaArrowDown, FaFileDownload } from "react-icons/fa";
import { CONTACT, DEV_JOBS, PROFILE } from "../data/portfolio.js";
import { scrollToChapter } from "../lib/motion.js";
import Creature from "../components/creatures/Creature.jsx";
import "./Portal.css";

const LETTER_COLORS = ["var(--salmon)", "var(--chartreuse)", "var(--teal)", "var(--bubblegum)", "var(--lavender)"];
const currentJob = DEV_JOBS.find((j) => j.current);

/** Googly eyes that sit on top of a letter. */
function LetterEyes() {
  return (
    <svg className="portal__letter-eyes" viewBox="0 0 44 22" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="9" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx="33" cy="11" r="9" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2.5" />
      <circle data-eye="3.5" cx="11" cy="11" r="4" fill="var(--ink)" />
      <circle data-eye="3.5" cx="33" cy="11" r="4" fill="var(--ink)" />
      <ellipse className="portal__letter-lid" cx="11" cy="11" rx="10" ry="10" fill="var(--c)" stroke="var(--ink)" strokeWidth="2.5" />
      <ellipse className="portal__letter-lid" cx="33" cy="11" rx="10" ry="10" fill="var(--c)" stroke="var(--ink)" strokeWidth="2.5" />
    </svg>
  );
}

/** The toothy, swirling portal in the middle of the landscape. */
function PortalHole() {
  const teeth = [];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const x1 = 100 + Math.cos(a - 0.12) * 78;
    const y1 = 100 + Math.sin(a - 0.12) * 78;
    const x2 = 100 + Math.cos(a + 0.12) * 78;
    const y2 = 100 + Math.sin(a + 0.12) * 78;
    const xt = 100 + Math.cos(a) * 64;
    const yt = 100 + Math.sin(a) * 64;
    teeth.push(`M${x1.toFixed(1)} ${y1.toFixed(1)} L${xt.toFixed(1)} ${yt.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} Z`);
  }
  return (
    <div className="portal__hole" aria-hidden="true">
      <div className="portal__swirl" />
      <svg viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="90" fill="none" stroke="var(--maroon)" strokeWidth="22" />
        {teeth.map((d, i) => (
          <path key={i} d={d} fill="var(--cream)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
        ))}
        <circle cx="100" cy="100" r="99" fill="none" stroke="var(--ink)" strokeWidth="4" />
        <circle cx="100" cy="100" r="79" fill="none" stroke="var(--ink)" strokeWidth="3" />
      </svg>
    </div>
  );
}

/** Location 1 — the landscape you arrive in. */
export default function Portal() {
  const letters = [...PROFILE.firstName.toUpperCase()];

  return (
    <section id="cover" className="portal grainy" aria-labelledby="portal-title" tabIndex={-1}>
      {/* ---------- Sky + far layers (slow parallax) ---------- */}
      <div className="portal__sky" aria-hidden="true">
        <div className="portal__planet" data-parallax="0.25">
          <span />
        </div>
        <span className="portal__star portal__star--1" />
        <span className="portal__star portal__star--2" />
        <span className="portal__star portal__star--3" />
        <span className="portal__star portal__star--4" />
      </div>

      <svg className="portal__hills portal__hills--back" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true" data-parallax="0.12">
        <path d="M0 300 L0 160 C 140 80 260 120 380 150 C 520 186 600 70 760 90 C 900 108 1000 180 1200 120 L1200 300 Z" fill="var(--mauve)" />
        <path d="M0 160 C 140 80 260 120 380 150 C 520 186 600 70 760 90 C 900 108 1000 180 1200 120" fill="none" stroke="var(--ink)" strokeWidth="4" />
      </svg>

      <div className="portal__hole-wrap" data-parallax="0.06">
        <PortalHole />
        <Creature kind="floater" name="A floater drifting out of the portal" says="blub. (hello.)" size={86} motion="drift" className="portal__floater portal__floater--1" />
        <Creature kind="floater" name="Another floater" says="we come in peace. mostly." size={60} motion="drift" className="portal__floater portal__floater--2" style={{ "--rot": "12deg" }} />
      </div>

      <svg className="portal__hills portal__hills--mid" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true" data-parallax="-0.05">
        <defs>
          <pattern id="hill-stripes" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
            <rect width="26" height="26" fill="var(--sage)" />
            <rect width="9" height="26" fill="var(--frog)" opacity="0.55" />
          </pattern>
        </defs>
        <path d="M0 300 L0 190 C 120 150 220 210 340 190 C 470 168 560 120 700 150 C 840 180 940 140 1060 160 C 1120 170 1170 180 1200 176 L1200 300 Z" fill="url(#hill-stripes)" />
        <path d="M0 190 C 120 150 220 210 340 190 C 470 168 560 120 700 150 C 840 180 940 140 1060 160 C 1120 170 1170 180 1200 176" fill="none" stroke="var(--ink)" strokeWidth="4" />
      </svg>

      {/* ---------- Content ---------- */}
      <div className="portal__content">
        <p className="portal__kicker hand-label" data-reveal="write">
          you have arrived in the Weirdlands. home of…
        </p>

        <h1 id="portal-title" className="portal__name" aria-label={PROFILE.fullName}>
          {letters.map((ch, i) => (
            <span key={i} className="portal__slot" data-reveal="drop" style={{ "--d": `${250 + i * 120}ms`, "--drop-rot": `${i % 2 ? 18 : -18}deg` }}>
              <span className="portal__letter" style={{ "--c": LETTER_COLORS[i % LETTER_COLORS.length], "--tilt": `${[-6, 4, -3, 7, -5][i % 5]}deg`, "--blink-delay": `${i * 0.7}s` }} aria-hidden="true">
                <LetterEyes />
                {ch}
              </span>
            </span>
          ))}
        </h1>

        <p className="portal__fullname" data-reveal="up" style={{ "--d": "900ms" }} aria-hidden="true">
          {PROFILE.middleName} {PROFILE.lastName}
        </p>

        <p className="portal__role" data-reveal="up" style={{ "--d": "1050ms" }}>
          <strong>{PROFILE.role}</strong> · {PROFILE.credential.replace(" · ", ", ")}
        </p>

        <p className="portal__notes hand-label" data-reveal="write" style={{ "--d": "1150ms" }}>
          <span>✓ graduated 2026</span>
          <span>✦ currently building at {currentJob?.company}</span>
        </p>

        <div className="portal__actions" data-reveal="up" style={{ "--d": "1250ms" }}>
          <button type="button" className="blob-btn" onClick={() => scrollToChapter("about")}>
            step through the portal <FaArrowDown aria-hidden="true" />
          </button>
          <button type="button" className="blob-btn blob-btn--pink" onClick={() => scrollToChapter("vault")}>
            see her inventions
          </button>
          <a className="blob-btn blob-btn--cream" href={CONTACT.cv.href} download={CONTACT.cv.fileName}>
            <FaFileDownload aria-hidden="true" /> CV
          </a>
        </div>
      </div>

      {/* ---------- Narrator + notes ---------- */}
      <div className="portal__narrator" data-reveal="slide" style={{ "--d": "1400ms", "--slide-x": "50vw", "--slide-rot": "14deg" }}>
        <p className="portal__narration speech">
          oh! a visitor. that's <strong>{PROFILE.firstName}</strong> up there — she builds things for the web. come in, come in. don't mind the teeth.
        </p>
        <Creature
          kind="molar"
          name="Molar, your guide"
          says={["I have 9 teeth and no dentist.", "the portal doesn't bite. usually.", "scroll down. the lab is my favourite part."]}
          size={150}
          side="left"
          className="portal__molar"
        />
      </div>

      {/* ---------- Ground + residents ---------- */}
      <div className="portal__ground" aria-hidden="true" />
      <Creature kind="peepers" name="Peepers the eyeball plant" says={["we're watching. lovingly.", "photosynthesis is hard with eyelids."]} size={130} className="portal__peepers" />
      <div className="portal__skully-track">
        <Creature kind="skully" name="Skully, scuttling by" says={["don't mind me. just commuting.", "I'm late for a meeting with the tentacle."]} size={74} className="portal__skully" />
      </div>
      <Creature kind="trio" name="Trio, a nervous bean" says={["AH. oh. it's you. hi.", "please don't move the mouse so fast."]} size={100} skittish className="portal__trio" />

      <button type="button" className="portal__scroll hand-label" onClick={() => scrollToChapter("about")}>
        scroll to explore ↓
      </button>
    </section>
  );
}
