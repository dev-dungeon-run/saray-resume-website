import { DEV_JOBS, EDUCATION, JOBS } from "../data/portfolio.js";
import SectionHead from "../components/SectionHead.jsx";
import "./Experience.css";

const partTime = (title) => /part-time/i.test(title);

export default function Experience() {
  const education = [...EDUCATION].reverse(); // newest first

  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title" tabIndex={-1}>
      <div className="container">
        <SectionHead
          id="experience-title"
          index="04"
          label="Experience & Education"
          title={
            <>
              Where I&rsquo;ve <span className="serif">worked and studied.</span>
            </>
          }
        />

        <div className="xp__columns">
          {/* ---------- Experience ---------- */}
          <div>
            <h3 className="xp__group" data-reveal="up">
              Experience
            </h3>
            <ol className="xp__list">
              {DEV_JOBS.map((job, i) => (
                <li key={job.company} className="xp__item" data-reveal="up" style={{ "--d": `${i * 70}ms` }}>
                  <p className="xp__when">{job.dates}</p>
                  <div className="xp__what">
                    <h4 className="xp__role">{job.title.replace(/^Part-Time /, "")}</h4>
                    <p className="xp__org">
                      {job.company}
                      {job.current && <span className="xp__badge xp__badge--live">Current</span>}
                      {partTime(job.title) && <span className="xp__badge">Part-time</span>}
                      {job.remote && <span className="xp__badge">Remote</span>}
                    </p>
                    <ul className="xp__points">
                      {job.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>

            <h4 className="xp__subgroup" data-reveal="up">
              Earlier roles
            </h4>
            <ul className="xp__earlier">
              {JOBS.map((job, i) => (
                <li key={job.title} data-reveal="up" style={{ "--d": `${i * 60}ms` }}>
                  <h5>{job.title}</h5>
                  <p>{job.description}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Education ---------- */}
          <div>
            <h3 className="xp__group" data-reveal="up">
              Education
            </h3>
            <ol className="xp__list">
              {education.map((ed, i) => (
                <li key={ed.school} className="xp__item" data-reveal="up" style={{ "--d": `${i * 70}ms` }}>
                  <p className="xp__when">{ed.dates ?? "—"}</p>
                  <div className="xp__what">
                    <h4 className="xp__role">{ed.detail}</h4>
                    <p className="xp__org">
                      {ed.school}
                      {ed.badge && <span className="xp__badge xp__badge--live">Graduated</span>}
                    </p>
                    <p className="xp__place">{ed.place}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
