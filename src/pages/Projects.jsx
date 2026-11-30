import { useId, useState } from "react";
import { FaExternalLinkAlt, FaChevronDown } from "react-icons/fa";
import { MISSIONS } from "../data/portfolio.js";
import Page from "../components/Page.jsx";
import Doodle from "../components/Doodle.jsx";
import HiddenCritter from "../components/HiddenCritter.jsx";
import { CafeCup, FlappyScene } from "../components/ProjectDoodles.jsx";
import "./Projects.css";

// Each live project gets its own look: paper, screen-print colour, doodle, note
const THEMES = {
  "toon-cafe": {
    paper: "paper-pink",
    ink: "var(--tomato)",
    doodle: <CafeCup />,
    note: "my cartoon café ☕",
    tape: "tape--mint",
  },
  flappy: {
    paper: "paper-grid",
    ink: "var(--sky)",
    doodle: <FlappyScene />,
    note: "made in Unity!",
    tape: "tape--mustard",
  },
};

/** One project as its own collage, with a paper flap that unfolds to show the details. */
function ProjectSpread({ project, index }) {
  const [open, setOpen] = useState(false);
  const flapId = useId();
  const theme = THEMES[project.id] ?? THEMES.flappy;
  const flipped = index % 2 === 1; // alternate the composition left/right

  return (
    <article className={`project ${flipped ? "project--flipped" : ""}`} style={{ "--accent": theme.ink }}>
      {/* Screen-printed artwork, taped down */}
      <figure className="project__art-wrap" data-reveal="slide" style={{ "--slide-x": flipped ? "140px" : "-140px", "--slide-rot": flipped ? "10deg" : "-10deg" }}>
        <span className={`tape ${theme.tape} project__tape`} />
        <div className="project__art">
          <img src={project.image} alt="" loading="lazy" decoding="async" />
        </div>
        <figcaption className="project__art-note note">{theme.note}</figcaption>
      </figure>

      {/* The write-up, on its own scrap of paper */}
      <div className="project__copy-wrap scrap-shadow" data-reveal="drop" style={{ "--d": "200ms", "--drop-rot": flipped ? "-6deg" : "6deg" }}>
        <div className={`project__copy scrap ${theme.paper}`}>
          <p className="project__num note note--ink">project #{index + 1}</p>
          <h3 className="project__title">{project.title}</h3>

          <ul className="project__tech" aria-label="Built with">
            {project.tech.map((t) => (
              <li key={t} className="sticker">
                {t}
              </li>
            ))}
          </ul>

          <div className="project__actions">
            <a className="doodle-btn" href={project.url} target="_blank" rel="noreferrer">
              {project.linkLabel} <FaExternalLinkAlt aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <button
              type="button"
              className="doodle-btn doodle-btn--paper project__flap-btn"
              aria-expanded={open}
              aria-controls={flapId}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "fold it back" : "unfold the notes"}
              <FaChevronDown aria-hidden="true" className="project__chev" />
            </button>
          </div>

          {/* Folded paper flap with the details */}
          <div id={flapId} className={`project__flap paper-lined ${open ? "is-open" : ""}`} hidden={!open}>
            <dl className="project__facts">
              <div>
                <dt>built with</dt>
                <dd>{project.tech.join(", ")}</dd>
              </div>
              <div>
                <dt>what it is</dt>
                <dd>{project.description || <span className="project__todo">notes coming soon — still writing this page!</span>}</dd>
              </div>
              {project.contribution && (
                <div>
                  <dt>my part</dt>
                  <dd>{project.contribution}</dd>
                </div>
              )}
              <div>
                <dt>try it</dt>
                <dd>
                  <a href={project.url} target="_blank" rel="noreferrer">
                    {project.url.replace(/^https?:\/\//, "")}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="project__doodle" data-reveal="pop" style={{ "--d": "450ms" }}>
        {theme.doodle}
      </div>
    </article>
  );
}

/** Page 04 — projects, each as its own illustrated composition. */
export default function Projects() {
  const live = MISSIONS.filter((m) => m.status === "live");
  const soon = MISSIONS.filter((m) => m.status !== "live");

  return (
    <Page
      id="projects"
      number="04"
      title="projects"
      paper="plain"
      kicker="Things I've built and put out into the world. Each one gets its own page in here."
    >
      <div className="projects__list">
        {live.map((p, i) => (
          <ProjectSpread key={p.id} project={p} index={i} />
        ))}
      </div>

      {/* ---------- Unfinished sketches ---------- */}
      <div className="projects__sketches">
        <h3 className="projects__subhead note note--ink" data-reveal="write">
          still in the sketchbook…
        </h3>
        <Doodle shape="arrow-down" size={50} color="var(--tomato)" className="projects__sub-arrow" delay={500} />

        <ul className="projects__sketch-list">
          {soon.map((p, i) => (
            <li key={p.id} data-reveal="drop" style={{ "--d": `${i * 100}ms`, "--drop-rot": `${i % 2 ? 10 : -10}deg` }}>
              <article className="sketch-card" style={{ "--tilt": `${[-3, 2, -1.5, 3][i % 4]}deg` }}>
                <div className="sketch-card__art">
                  <img src={p.image} alt="" loading="lazy" decoding="async" />
                </div>
                <h4 className="sketch-card__title">{p.title}</h4>
                <p className="sketch-card__note note">idea #{live.length + i + 1} — coming soon</p>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <HiddenCritter id="projects" kind="blink" edge="left" size={70} style={{ top: "62%" }} />
    </Page>
  );
}
