import { FiArrowUpRight } from "react-icons/fi";
import { MISSIONS } from "../data/portfolio.js";
import SectionHead from "../components/SectionHead.jsx";
import "./Work.css";

const kindOf = (p) => (p.tech.includes("Unity") ? "Game" : "Website");
const hostOf = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function CaseStudy({ project, index }) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className={`case ${index % 2 ? "case--flipped" : ""}`}>
      {/* ---------- Visual preview in a browser frame ---------- */}
      <a className="case__visual" href={project.url} target="_blank" rel="noreferrer" data-reveal="up" tabIndex={-1} aria-hidden="true">
        <div className="case__chrome">
          <span className="case__lights">
            <i />
            <i />
            <i />
          </span>
          <span className="case__url">{hostOf(project.url)}</span>
        </div>
        <div className="case__shot">
          <img src={project.image} alt="" loading="lazy" decoding="async" />
        </div>
        <span className="case__caption">
          Fig. {num} — cover art
        </span>
      </a>

      {/* ---------- Write-up ---------- */}
      <div className="case__info" data-reveal="up" style={{ "--d": "100ms" }}>
        <p className="eyebrow">
          <span className="eyebrow__index">Case {num}</span>
          <span aria-hidden="true">·</span>
          {kindOf(project)}
        </p>
        <h3 className="case__title">{project.title}</h3>

        {project.description ? (
          <p className="case__desc">{project.description}</p>
        ) : (
          <p className="case__desc case__desc--pending">Write-up in progress — a full case study for this project is on its way.</p>
        )}

        <dl className="case__meta">
          <div>
            <dt>Role</dt>
            <dd>{project.contribution || <span className="case__pending">To be added</span>}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd className="case__stack">
              {project.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt>Live</dt>
            <dd>
              <a className="link case__host" href={project.url} target="_blank" rel="noreferrer">
                {hostOf(project.url)}
              </a>
            </dd>
          </div>
        </dl>

        <a className="btn case__cta" href={project.url} target="_blank" rel="noreferrer">
          {project.linkLabel} <FiArrowUpRight aria-hidden="true" className="btn__arrow" />
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

export default function Work() {
  const live = MISSIONS.filter((m) => m.status === "live");
  const upcoming = MISSIONS.filter((m) => m.status !== "live");

  return (
    <section id="work" className="section work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="container">
        <SectionHead
          id="work-title"
          index="03"
          label="Selected work"
          title={
            <>
              Things I&rsquo;ve <span className="serif">shipped.</span>
            </>
          }
          lede="Projects that are live and clickable today, with more in development."
        />

        <div className="work__cases">
          {live.map((p, i) => (
            <CaseStudy key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* ---------- In development ---------- */}
        <div className="work__upcoming" data-reveal="up">
          <h3 className="work__upcoming-title">In development</h3>
          <ol className="work__upcoming-list">
            {upcoming.map((p, i) => (
              <li key={p.id}>
                <span className="work__upcoming-num">{String(live.length + i + 1).padStart(2, "0")}</span>
                <span className="work__upcoming-name">{p.title}</span>
                <span className="work__upcoming-status">
                  <i aria-hidden="true" />
                  In progress
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
