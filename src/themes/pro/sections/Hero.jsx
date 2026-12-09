import { useEffect, useState } from "react";
import { FiArrowDown, FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import { CONTACT, DEV_JOBS, EDUCATION, LANGUAGES, PROFILE } from "../data/portfolio.js";
import { scrollToChapter } from "../lib/motion.js";
const current = DEV_JOBS.find((j) => j.current);
const university = EDUCATION[EDUCATION.length - 1];
const LANG_CODES = { English: "EN", Spanish: "ES", French: "FR" };

/** Her real profile, shown as a small JSON file in an editor window. */
const PROFILE_LINES = [
  [{ p: "{" }],
  [{ k: "  \"name\"" }, { p: ": " }, { s: `"${PROFILE.fullName}"` }, { p: "," }],
  [{ k: "  \"role\"" }, { p: ": " }, { s: `"${PROFILE.role}"` }, { p: "," }],
  [{ k: "  \"currently\"" }, { p: ": " }, { s: `"${current?.title} @ ${current?.company}"` }, { p: "," }],
  [{ k: "  \"education\"" }, { p: ": " }, { s: `"${university.detail}"` }, { p: "," }],
  [{ k: "  \"graduated\"" }, { p: ": " }, { n: "2026" }, { p: "," }],
  [{ k: "  \"based_in\"" }, { p: ": " }, { s: `"${PROFILE.base}"` }, { p: "," }],
  [{ k: "  \"languages\"" }, { p: ": [" }, { s: LANGUAGES.map((l) => `"${l.name}"`).join(", ") }, { p: "]," }],
  [{ k: "  \"stack\"" }, { p: ": [" }],
  [{ s: '    "React", "TypeScript", "Java",' }],
  [{ s: '    "Python", "Unity"' }],
  [{ p: "  ]" }],
  [{ p: "}" }],
];

/** León local time, ticking once a minute. */
function useLocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "America/Mexico_City" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Hero() {
  const time = useLocalTime();

  return (
    <section id="top" className="hero section--dark" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="hero__inner container">
        <div className="hero__intro">
          <p className="hero__status" data-reveal="up">
            <span className="hero__dot" aria-hidden="true" />
            Currently {current?.title.toLowerCase()} at <strong>{current?.company}</strong>
          </p>

          <h1 id="hero-title" className="hero__name" data-reveal="up" style={{ "--d": "80ms" }}>
            {PROFILE.firstName} {PROFILE.middleName}
            <br />
            <span className="serif">{PROFILE.lastName}</span>
          </h1>

          <p className="hero__role" data-reveal="up" style={{ "--d": "160ms" }}>
            {PROFILE.role} <span aria-hidden="true">/</span> Software &amp; Computer Science graduate
          </p>

          <p className="hero__statement" data-reveal="up" style={{ "--d": "220ms" }}>
            {PROFILE.tagline} Trained at {PROFILE.school}, shaped by living between cultures, and comfortable
            moving between code, design and three languages.
          </p>

          <div className="hero__actions" data-reveal="up" style={{ "--d": "300ms" }}>
            <button type="button" className="btn btn--light" onClick={() => scrollToChapter("work")}>
              View projects <FiArrowDown aria-hidden="true" className="btn__down" />
            </button>
            <a className="btn btn--ghost-dark" href={CONTACT.cv.href} download={CONTACT.cv.fileName}>
              Download résumé <FiArrowDownRight aria-hidden="true" className="btn__down" />
            </a>
            <button type="button" className="btn btn--ghost-dark" onClick={() => scrollToChapter("contact")}>
              Contact me <FiArrowUpRight aria-hidden="true" className="btn__arrow" />
            </button>
          </div>
        </div>

        {/* ---------- Editor window ---------- */}
        <figure className="hero__editor" data-reveal="up" style={{ "--d": "260ms" }}>
          <div className="hero__editor-bar" aria-hidden="true">
            <span className="hero__lights">
              <i />
              <i />
              <i />
            </span>
            <span className="hero__file">saray.json</span>
          </div>
          <pre className="hero__code" aria-label="Profile summary as a JSON file">
            <code>
              {PROFILE_LINES.map((tokens, i) => (
                <span key={i} className="hero__line" style={{ "--l": i }}>
                  <span className="hero__ln" aria-hidden="true">
                    {String(i + 1).padStart(2, " ")}
                  </span>
                  {tokens.map((t, j) => {
                    const [type, text] = Object.entries(t)[0];
                    return (
                      <span key={j} className={`tok tok--${type}`}>
                        {text}
                      </span>
                    );
                  })}
                </span>
              ))}
            </code>
          </pre>
          <figcaption className="hero__editor-foot">
            <span>JSON · UTF-8</span>
            <span>Ln {PROFILE_LINES.length}, Col 2</span>
          </figcaption>
        </figure>
      </div>

      {/* ---------- Meta strip ---------- */}
      <dl className="hero__meta container" data-reveal="up" style={{ "--d": "380ms" }}>
        <div>
          <dt>Role</dt>
          <dd>{PROFILE.role}</dd>
        </div>
        <div>
          <dt>Education</dt>
          <dd>{PROFILE.school}, &rsquo;26</dd>
        </div>
        <div>
          <dt>Based in</dt>
          <dd>
            {PROFILE.base} <span className="hero__time">· {time}</span>
          </dd>
        </div>
        <div>
          <dt>Languages</dt>
          <dd>{LANGUAGES.map((l) => LANG_CODES[l.name] ?? l.name).join(" · ")}</dd>
        </div>
      </dl>
    </section>
  );
}
