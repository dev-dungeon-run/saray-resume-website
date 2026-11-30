import { FaGraduationCap, FaMapMarkerAlt, FaLaptopCode } from "react-icons/fa";
import { ART, DEV_JOBS, EDUCATION, JOBS } from "../data/portfolio.js";
import ChapterHeader from "../components/ChapterHeader.jsx";
import Doodle from "../components/Doodle.jsx";
import "./Journey.css";

export default function Journey() {
  return (
    <section id="journey" className="chapter journey" aria-labelledby="journey-title" tabIndex={-1}>
      {/* The winding road at night, drifting slower than the page */}
      <div className="journey__road" aria-hidden="true" data-parallax="0.25">
        <img src={ART.road} alt="" loading="lazy" decoding="async" />
      </div>

      <div className="chapter__inner">
        <ChapterHeader
          number="4"
          title="The Journey"
          id="journey-title"
          tone="dark"
          kicker="The software work I do now, where I trained, and the side quests that built my character."
          sfx="VROOM!"
        />

        {/* ---------- Professional software experience ---------- */}
        <div className="journey__track">
          <h3 className="journey__track-title caption">Main quests · Software experience</h3>

          <ol className="journey__strip journey__strip--dev">
            {DEV_JOBS.map((job, i) => (
              <li key={job.company} className="journey__cell" data-reveal={i % 2 ? "right" : "left"} style={{ "--d": `${i * 150}ms` }}>
                <article className={`journey__panel journey__panel--dev panel ${job.current ? "is-current" : ""}`}>
                  <span className="journey__dev-sfx sfx" aria-hidden="true">
                    {job.sfx}
                  </span>

                  <div className="journey__dev-head">
                    <FaLaptopCode className="journey__icon" aria-hidden="true" />
                    <div>
                      <h4 className="journey__name">{job.company}</h4>
                      <p className="journey__detail">{job.title}</p>
                    </div>
                  </div>

                  <div className="journey__badges">
                    <span className="journey__dates">{job.dates}</span>
                    {job.current && <span className="journey__badge journey__badge--now">Now</span>}
                    {job.remote && <span className="journey__badge">Remote</span>}
                  </div>

                  <ul className="journey__points">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* ---------- Education strip ---------- */}
        <div className="journey__track">
          <h3 className="journey__track-title caption">Training arc · Education</h3>

          <ol className="journey__strip journey__strip--edu">
            {EDUCATION.map((ed, i) => (
              <li key={ed.school} className="journey__cell" data-reveal={i % 2 ? "right" : "left"} style={{ "--d": `${i * 150}ms` }}>
                <article className="journey__panel journey__panel--edu panel">
                  <FaGraduationCap className="journey__icon" aria-hidden="true" />
                  <h4 className="journey__name">{ed.school}</h4>
                  <p className="journey__detail">{ed.detail}</p>
                  <p className="journey__meta">
                    <FaMapMarkerAlt aria-hidden="true" /> {ed.place}
                  </p>
                  {ed.dates && <p className="journey__dates">{ed.dates}</p>}
                  {ed.badge && (
                    <span className="journey__stamp" aria-label={ed.badge}>
                      {ed.badge}
                    </span>
                  )}
                </article>
              </li>
            ))}
          </ol>
          <Doodle shape="arrow" size={80} color="var(--yellow)" className="journey__arrow" delay={250} />
        </div>

        {/* ---------- Work strip ---------- */}
        <div className="journey__track">
          <h3 className="journey__track-title caption">Side quests · Earlier work</h3>

          <ol className="journey__strip journey__strip--work">
            {JOBS.map((job, i) => (
              <li key={job.title} className="journey__cell" data-reveal="up" style={{ "--d": `${i * 140}ms` }}>
                <article className="journey__panel journey__panel--work panel">
                  <span className="journey__sfx sfx" aria-hidden="true">
                    {job.sfx}
                  </span>
                  <h4 className="journey__name">{job.title}</h4>
                  <p className="journey__desc">{job.description}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
