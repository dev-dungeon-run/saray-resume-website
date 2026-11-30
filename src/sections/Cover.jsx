import { useCallback } from "react";
import { FaArrowDown, FaFileDownload } from "react-icons/fa";
import { ART, CONTACT, PROFILE } from "../data/portfolio.js";
import { hasFinePointer, prefersReducedMotion, scrollToChapter } from "../lib/motion.js";
import Starburst from "../components/Starburst.jsx";
import TypeWriter from "../components/TypeWriter.jsx";
import Doodle from "../components/Doodle.jsx";
import "./Cover.css";

const INTRO = `HI! I'M ${PROFILE.firstName.toUpperCase()}. ${PROFILE.tagline.toUpperCase()}`;

/**
 * Chapter 0 — the comic cover. Layers move with scroll (data-parallax) and,
 * on desktop, with the mouse (--mx / --my), so the cover feels printed in depth.
 */
export default function Cover({ opened }) {
  const onPointerMove = useCallback((e) => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  }, []);

  return (
    <section
      id="cover"
      className={`cover ${opened ? "is-opened" : ""}`}
      aria-labelledby="cover-title"
      tabIndex={-1}
      onPointerMove={onPointerMove}
    >
      {/* ---------- Background layers (decorative) ---------- */}
      <div className="cover__bg" aria-hidden="true">
        <div className="cover__rays" data-parallax="0.08" />
        <div className="cover__dots halftone" data-parallax="0.18" />
        <div className="cover__slab pop-dots" data-parallax="-0.06" />
      </div>

      {/* ---------- Masthead strip ---------- */}
      <div className="cover__masthead">
        <span className="cover__issue">Issue #01</span>
        <span className="cover__masthead-text">A creative software story</span>
        <span className="cover__price">Price: 1 scroll</span>
      </div>

      <div className="cover__layout">
        {/* ---------- Title block ---------- */}
        <div className="cover__title-block">
          <p className="cover__kicker caption" data-reveal="left">
            The adventures of
          </p>

          <h1 id="cover-title" className="cover__title">
            <span className="cover__first" data-reveal="slam" style={{ "--d": "120ms" }}>
              {PROFILE.firstName}
            </span>
            <span className="cover__rest" data-reveal="wipe" style={{ "--d": "450ms" }}>
              {PROFILE.middleName} {PROFILE.lastName}
            </span>
          </h1>

          <p className="cover__role" data-reveal="up" style={{ "--d": "650ms" }}>
            <strong>{PROFILE.role}</strong>
            <span>{PROFILE.credential}</span>
          </p>

          {/* Dialogue box with a portrait in the corner */}
          <div className="cover__dialogue" data-reveal="up" style={{ "--d": "850ms" }}>
            <img className="cover__dialogue-face" src={ART.portrait} alt="" width="64" height="80" />
            <p className="cover__dialogue-text">
              <TypeWriter text={INTRO} start={opened} speed={24} />
            </p>
          </div>

          <div className="cover__actions" data-reveal="up" style={{ "--d": "1000ms" }}>
            <button type="button" className="btn btn--red" onClick={() => scrollToChapter("origin")}>
              Start reading <FaArrowDown aria-hidden="true" />
            </button>
            <button type="button" className="btn" onClick={() => scrollToChapter("missions")}>
              See my projects
            </button>
            <a className="btn btn--paper" href={CONTACT.cv.href} download={CONTACT.cv.fileName}>
              <FaFileDownload aria-hidden="true" /> CV
            </a>
          </div>
        </div>

        {/* ---------- Portrait panel ---------- */}
        <div className="cover__art" data-parallax="-0.1">
          <div className="cover__art-tilt">
            <figure className="cover__portrait" data-reveal="pop" style={{ "--d": "300ms", "--pop-rot": "8deg" }}>
              <img src={ART.portrait} alt={`Drawing of ${PROFILE.firstName}`} width="900" height="1125" fetchPriority="high" />
            </figure>

            <div className="cover__exclaim bubble" data-reveal="pop" style={{ "--d": "900ms" }} aria-hidden="true">
              !
            </div>

            <div className="cover__pow" data-reveal="pop" style={{ "--d": "1100ms", "--pop-rot": "-25deg" }}>
              <Starburst color="var(--yellow)" size="clamp(120px, 15vw, 190px)" spikes={13} decorative>
                <span className="cover__pow-text">POW!</span>
              </Starburst>
            </div>

            <span className="mini-bubble cover__mini cover__mini--1" aria-hidden="true">HI!</span>
            <span className="mini-bubble cover__mini cover__mini--2" aria-hidden="true">&lt;/&gt;</span>
          </div>
        </div>
      </div>

      <Doodle shape="sparkle" color="var(--ink)" size={54} className="cover__doodle cover__doodle--1" delay={1400} />
      <Doodle shape="star" color="var(--ink)" size={40} className="cover__doodle cover__doodle--2" delay={1600} />

      {/* Barcode, because every cover needs one */}
      <div className="cover__barcode" aria-hidden="true">
        <span />
        <small>0 2026 00001 1</small>
      </div>

      <button type="button" className="cover__scroll" onClick={() => scrollToChapter("origin")}>
        Turn the page <FaArrowDown aria-hidden="true" />
      </button>
    </section>
  );
}
