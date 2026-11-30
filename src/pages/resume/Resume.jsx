import { Fragment } from "react";
import Navbar from "../../shared/navbar/Navbar.jsx";
import meImg from "../../assets/resume_page_images/drawingOfMe.png";
import {
  PROFILE,
  HEADER_LINKS,
  EDUCATION,
  ABOUT_ME,
  JOBS,
  SKILLS_GRID,
  SKILLS_ROW,
  FUN_FACTS,
  STRENGTHS,
  INTERESTS,
  LANGUAGES,
} from "./resumeData.js";
import "./Resume.css";

function SkillGroup({ title, items }) {
  return (
    <div className="skill-group">
      <h3 className="item-title">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Resume() {
  return (
    <div className="resume-page">
      <Navbar />

      <main className="resume-container">
        <article className="resume-sheet">
          {/* ---------- Header: photo, name, quick links ---------- */}
          <header className="resume-section resume-header">
            <div className="resume-header__intro">
              <img src={meImg} alt="Drawing of Saray" className="resume-photo" />

              <div className="name-block">
                <div className="name-block__title">
                  <h1 className="resume-name">
                    <span>{PROFILE.firstNames}</span>
                    <span>{PROFILE.lastName}</span>
                  </h1>

                  <div className="divider" />

                  <h2 className="item-title">{PROFILE.title}</h2>
                </div>

                <div className="location">
                  <p>{PROFILE.tagline}</p>
                  <a className="paper-button" href={PROFILE.location.href} target="_blank" rel="noreferrer">
                    {PROFILE.location.label}
                  </a>
                </div>
              </div>
            </div>

            <nav className="resume-header__links" aria-label="Contact and CV">
              {HEADER_LINKS.map(({ label, href, external, download }) => (
                <a
                  key={label}
                  className="paper-button"
                  href={href}
                  download={download}
                  {...(external && { target: "_blank", rel: "noreferrer" })}
                >
                  {label}
                </a>
              ))}
            </nav>
          </header>

          {/* ---------- Body: two columns of cards ---------- */}
          <div className="resume-section resume-body">
            <div className="resume-column">
              <section className="resume-card education-card">
                <h2 className="section-title">Education</h2>
                {EDUCATION.map(({ school, degree, place, dates }, i) => (
                  <Fragment key={school}>
                    {i > 0 && <div className="divider" />}
                    <div className="school">
                      <h3 className="item-title">{school}</h3>
                      <p className="school__degree">{degree}</p>
                      <p>
                        {place}
                        {dates && (
                          <>
                            <br />
                            {dates}
                          </>
                        )}
                      </p>
                    </div>
                  </Fragment>
                ))}
              </section>

              <section className="resume-card about-card">
                <h2 className="section-title">About Me</h2>
                <p>{ABOUT_ME}</p>
              </section>

              <section className="resume-card work-card">
                <h2 className="section-title">Work Experience</h2>
                {JOBS.map(({ title, description }) => (
                  <div key={title} className="job">
                    <h3 className="item-title">{title}</h3>
                    <p>{description}</p>
                  </div>
                ))}
              </section>
            </div>

            <div className="resume-column">
              <section className="resume-card skills-card">
                <h2 className="section-title">Skills</h2>

                <div className="skills-grid">
                  {SKILLS_GRID.map((column, i) => (
                    <div key={i} className="skills-grid__column">
                      {column.map((group) => (
                        <SkillGroup key={group.title} {...group} />
                      ))}
                    </div>
                  ))}
                </div>

                <div className="skills-row">
                  {SKILLS_ROW.map((group) => (
                    <SkillGroup key={group.title} {...group} />
                  ))}
                </div>
              </section>

              <section className="resume-card fun-facts-card">
                <h2 className="section-title">Fun Facts</h2>
                <ul>
                  {FUN_FACTS.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          {/* ---------- Footer: interests + languages ---------- */}
          <div className="resume-section resume-footer">
            <section className="resume-card interests-card">
              <h2 className="section-title">Interests And Strengths</h2>

              <div>
                <h3 className="item-title">Strengths</h3>
                <ul>
                  {STRENGTHS.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="item-title">Interests</h3>
                <ul>
                  {INTERESTS.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="resume-card languages-card">
              <h2 className="section-title">Languages</h2>

              {LANGUAGES.map(({ name, level, label, color }) => (
                <div key={name} className="language">
                  <h3 className="item-title">{name}</h3>
                  <div className="language__bar" aria-hidden="true">
                    <div className="language__fill" style={{ width: `${level}%`, backgroundColor: color }} />
                  </div>
                  <p>{label}</p>
                </div>
              ))}
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}

export default Resume;
