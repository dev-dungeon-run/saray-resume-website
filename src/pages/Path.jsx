import { FaGraduationCap, FaLaptopCode, FaMapMarkerAlt, FaSchool } from "react-icons/fa";
import { DEV_JOBS, EDUCATION, JOBS } from "../data/portfolio.js";
import Page from "../components/Page.jsx";
import Critter from "../components/Critter.jsx";
import HiddenCritter from "../components/HiddenCritter.jsx";
import "./Path.css";

// Oldest → newest. (Dates come straight from the data; the high-school stop has none.)
const STOPS = [
  { kind: "school", icon: FaSchool, title: EDUCATION[0].school, detail: EDUCATION[0].detail, place: EDUCATION[0].place, paper: "paper-grid" },
  {
    kind: "school",
    icon: FaGraduationCap,
    title: EDUCATION[1].school,
    detail: EDUCATION[1].detail,
    place: EDUCATION[1].place,
    dates: EDUCATION[1].dates,
    stamp: EDUCATION[1].badge,
    paper: "paper-butter",
  },
  ...[...DEV_JOBS].reverse().map((job) => ({
    kind: "job",
    icon: FaLaptopCode,
    title: job.company,
    detail: job.title,
    dates: job.dates,
    remote: job.remote,
    current: job.current,
    points: job.points,
    paper: job.current ? "paper-mint" : "paper-lined",
  })),
];

// A hand-drawn wiggle running top to bottom (viewBox 0 0 100 1000, stretched to fit)
const ROAD =
  "M50 0 C 90 60, 90 120, 50 170 S 10 280, 50 340 S 92 450, 50 510 S 8 620, 50 680 S 90 790, 50 850 S 18 950, 50 1000";

/** Page 05 — education + work as a path that draws itself as you scroll. */
export default function Path() {
  return (
    <Page
      id="path"
      number="05"
      title="the path so far"
      paper="blue"
      kicker="From Georgia to León, from classrooms to code. Keep scrolling and the pencil draws the way."
    >
      <div className="path">
        <svg className="path__road" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {/* faint pencil guide, then the real line drawn on top as you scroll */}
          <path d={ROAD} className="path__guide" />
          <path d={ROAD} className="path__line" pathLength="1000" data-scroll-draw />
        </svg>

        <ol className="path__stops">
          {STOPS.map((stop, i) => {
            const Icon = stop.icon;
            return (
              <li key={stop.title} className={`path__stop ${i % 2 ? "path__stop--right" : "path__stop--left"}`}>
                <span className={`path__pin ${stop.current ? "is-current" : ""}`} aria-hidden="true">
                  <Icon />
                </span>

                <div className="path__card-wrap scrap-shadow" data-reveal="slide" style={{ "--slide-x": i % 2 ? "100px" : "-100px", "--slide-rot": i % 2 ? "6deg" : "-6deg" }}>
                  <article className={`path__card scrap ${stop.paper}`} style={{ "--tilt": `${i % 2 ? 1.5 : -1.5}deg` }}>
                    {stop.current && <p className="path__here note">you are here ★</p>}
                    <h3 className="path__title">{stop.title}</h3>
                    <p className="path__detail">{stop.detail}</p>

                    <div className="path__meta">
                      {stop.dates && <span className="sticker path__dates">{stop.dates}</span>}
                      {stop.place && (
                        <span className="path__place">
                          <FaMapMarkerAlt aria-hidden="true" /> {stop.place}
                        </span>
                      )}
                      {stop.remote && <span className="sticker path__badge">remote</span>}
                      {stop.current && <span className="sticker path__badge path__badge--now">now!</span>}
                    </div>

                    {stop.points && (
                      <ul className="path__points">
                        {stop.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    )}

                    {stop.stamp && <span className="path__stamp">{stop.stamp}</span>}
                  </article>
                </div>
              </li>
            );
          })}
        </ol>

        <Critter kind="noodle" name="Noodle, walking the path" says="still walking… where to next? 👀" size={100} side="left" className="path__walker" />
      </div>

      {/* ---------- Earlier jobs ---------- */}
      <div className="path__side">
        <h3 className="path__side-title note note--ink" data-reveal="write">
          side quests along the way:
        </h3>
        <ul className="path__side-list">
          {JOBS.map((job, i) => (
            <li key={job.title} data-reveal="drop" style={{ "--d": `${i * 120}ms`, "--drop-rot": `${i % 2 ? 9 : -9}deg` }}>
              <article className="sticky path__sticky" style={{ "--tilt": `${[-3, 2, -1.5][i % 3]}deg`, "--note-bg": ["#fde98a", "#f9c6d6", "#c9ecdf"][i % 3] }}>
                <h4 className="path__sticky-title">{job.title}</h4>
                <p>{job.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <HiddenCritter id="path" kind="gloom" edge="top" size={80} style={{ left: "70%" }} />
    </Page>
  );
}
