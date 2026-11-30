import { useEffect, useId, useState } from "react";
import { FaExternalLinkAlt, FaPowerOff } from "react-icons/fa";
import { MISSIONS } from "../data/portfolio.js";
import Goo from "../components/Goo.jsx";
import SceneHeader from "../components/SceneHeader.jsx";
import { BirdCannon, CoffeeBeast } from "../components/Machines.jsx";
import "./Vault.css";

// How each live project is presented as an invention
const INVENTIONS = {
  "toon-cafe": { Machine: CoffeeBeast, nickname: "a coffee machine with opinions", runLabel: "brew!", color: "var(--salmon)" },
  flappy: { Machine: BirdCannon, nickname: "a bird-launching contraption", runLabel: "launch!", color: "var(--teal)" },
};

function Invention({ project, index }) {
  const [running, setRunning] = useState(0); // bumps on every activation, restarts the animation
  const [open, setOpen] = useState(false);
  const reportId = useId();
  const { Machine, nickname, runLabel, color } = INVENTIONS[project.id];
  const flipped = index % 2 === 1;

  // The machine runs for a moment, then rests
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setRunning(0), 1600);
    return () => clearTimeout(t);
  }, [running]);

  const activate = () => {
    setRunning((n) => n + 1);
    setOpen(true);
  };

  return (
    <article className={`invention ${flipped ? "invention--flipped" : ""}`} style={{ "--inv": color }}>
      <div className="invention__stage" data-reveal="slide" style={{ "--slide-x": flipped ? "40vw" : "-40vw", "--slide-rot": flipped ? "12deg" : "-12deg" }}>
        <div key={running} className={`machine ${running ? "is-running" : ""}`}>
          <Machine />
        </div>
        <p className="invention__nickname hand-label">{nickname}</p>
      </div>

      <div className="invention__plaque weird-card" data-reveal="drop" style={{ "--d": "250ms", "--drop-rot": flipped ? "-6deg" : "6deg" }}>
        <p className="invention__no">invention #{String(index + 1).padStart(3, "0")}</p>
        <h3 className="invention__title">{project.title}</h3>

        <ul className="invention__tech" aria-label="Built with">
          {project.tech.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        <div className="invention__actions">
          <button type="button" className="blob-btn" onClick={activate} aria-controls={reportId} aria-expanded={open}>
            <FaPowerOff aria-hidden="true" /> {runLabel}
          </button>
          <a className="blob-btn blob-btn--cream" href={project.url} target="_blank" rel="noreferrer">
            {project.linkLabel} <FaExternalLinkAlt aria-hidden="true" />
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>

        <div id={reportId} className={`invention__report ${open ? "is-open" : ""}`} hidden={!open}>
          <p className="invention__report-title hand-label">specimen report</p>
          <dl>
            <div>
              <dt>built with</dt>
              <dd>{project.tech.join(", ")}</dd>
            </div>
            <div>
              <dt>what it is</dt>
              <dd>{project.description || <span className="invention__todo">report pending — the researchers are still writing it up.</span>}</dd>
            </div>
            {project.contribution && (
              <div>
                <dt>her part</dt>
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
          <button type="button" className="invention__close" onClick={() => setOpen(false)}>
            close report
          </button>
        </div>
      </div>
    </article>
  );
}

/** A sealed jar holding a project that isn't ready yet. Rattles if you poke it. */
function SealedJar({ project, number }) {
  const [poked, setPoked] = useState(0);

  useEffect(() => {
    if (!poked) return;
    const t = setTimeout(() => setPoked(0), 2400);
    return () => clearTimeout(t);
  }, [poked]);

  return (
    <button type="button" className={`sealed ${poked ? "is-poked" : ""}`} onClick={() => setPoked((n) => n + 1)}>
      <span className="sealed__lid" aria-hidden="true" />
      <span className="sealed__glass" aria-hidden="true">
        <img src={project.image} alt="" loading="lazy" decoding="async" />
        <span className="sealed__q">?</span>
      </span>
      <span className="sealed__label">
        specimen #{String(number).padStart(3, "0")}
        <br />
        {project.title.toLowerCase()} — coming soon
      </span>
      <span className="sealed__says speech" role="status">
        {poked ? "not ready yet. go away. 🫙" : ""}
      </span>
    </button>
  );
}

/** Location 4 — projects as inventions in a vault. */
export default function Vault() {
  const live = MISSIONS.filter((m) => m.status === "live" && INVENTIONS[m.id]);
  const soon = MISSIONS.filter((m) => m.status !== "live");

  return (
    <section id="vault" className="scene vault grainy" style={{ "--scene-bg": "var(--maroon)", "--scene-fg": "var(--cream)" }} aria-labelledby="vault-title" tabIndex={-1}>
      <Goo variant={2} />
      <div className="vault__spot vault__spot--1" aria-hidden="true" />
      <div className="vault__spot vault__spot--2" aria-hidden="true" />

      <div className="scene__inner">
        <SceneHeader
          id="vault-title"
          kicker="now entering: the Invention Vault"
          title="The Invention Vault"
          intro="Things she has built and set loose on the internet. Press a button — every machine still works."
          carrier="skully"
          carrierName="Skully, the vault keeper"
          carrierSays={["I guard the vault. with my legs.", "nobody has ever broken in. mostly because nobody tried."]}
          from="right"
          align="center"
        />

        <div className="vault__inventions">
          {live.map((p, i) => (
            <Invention key={p.id} project={p} index={i} />
          ))}
        </div>

        <h3 className="vault__subhead hand-label" data-reveal="write">
          sealed specimens — do not open (yet)
        </h3>
        <ul className="vault__jars">
          {soon.map((p, i) => (
            <li key={p.id} data-reveal="pop" style={{ "--d": `${i * 90}ms`, "--pop-rot": `${i % 2 ? 12 : -12}deg` }}>
              <SealedJar project={p} number={live.length + i + 1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
