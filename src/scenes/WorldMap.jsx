import { FaGraduationCap, FaLaptopCode, FaMapMarkerAlt, FaSchool } from "react-icons/fa";
import { DEV_JOBS, EDUCATION, JOBS } from "../data/portfolio.js";
import Goo from "../components/Goo.jsx";
import SceneHeader from "../components/SceneHeader.jsx";
import Creature from "../components/creatures/Creature.jsx";
import "./WorldMap.css";

// Oldest → newest
const ISLANDS = [
  { icon: FaSchool, name: EDUCATION[0].school, detail: EDUCATION[0].detail, place: EDUCATION[0].place, land: "var(--butter)" },
  { icon: FaGraduationCap, name: EDUCATION[1].school, detail: EDUCATION[1].detail, place: EDUCATION[1].place, dates: EDUCATION[1].dates, stamp: EDUCATION[1].badge, land: "var(--sage)" },
  ...[...DEV_JOBS].reverse().map((j) => ({
    icon: FaLaptopCode,
    name: j.company,
    detail: j.title,
    dates: j.dates,
    remote: j.remote,
    current: j.current,
    points: j.points,
    land: j.current ? "var(--chartreuse)" : "var(--salmon)",
  })),
];

// The sea route between islands (viewBox 0 0 100 1000, stretched to fit)
const ROUTE = "M50 0 C 95 70, 90 150, 50 210 S 6 330, 50 420 S 96 560, 50 640 S 4 780, 50 860 S 80 960, 50 1000";

/** Location 5 — education + work as islands on a map. */
export default function WorldMap() {
  return (
    <section id="map" className="scene map grainy" style={{ "--scene-bg": "#2f7f86", "--scene-fg": "var(--cream)" }} aria-labelledby="map-title" tabIndex={-1}>
      <Goo variant={0} />
      <div className="map__waves" aria-hidden="true" />

      <div className="scene__inner">
        <SceneHeader
          id="map-title"
          kicker="now entering: the Map"
          title="The Map"
          intro="Every island she has landed on so far. Keep scrolling and the route draws itself."
          carrier="floater"
          carrierName="Floater, the navigator"
          carrierSays={["I'm the navigator. I have no sense of direction.", "beware of the tentacle. it's friendly but wet."]}
          from="left"
        />

        <div className="map__sea">
          <svg className="map__route" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d={ROUTE} className="map__route-guide" />
            <path d={ROUTE} className="map__route-line" pathLength="1000" data-scroll-draw />
          </svg>

          <ol className="map__islands">
            {ISLANDS.map((isl, i) => {
              const Icon = isl.icon;
              return (
                <li key={isl.name} className={`map__stop ${i % 2 ? "map__stop--right" : "map__stop--left"}`}>
                  <span className={`map__pin ${isl.current ? "is-current" : ""}`} aria-hidden="true">
                    <Icon />
                  </span>

                  <div className="map__island-wrap" data-reveal="pop" style={{ "--pop-rot": `${i % 2 ? 14 : -14}deg` }}>
                  <article className="map__island" style={{ "--land": isl.land, "--tilt": `${i % 2 ? 1.5 : -1.5}deg` }}>
                    {isl.current && <p className="map__here hand-label">you are here ★</p>}
                    <h3 className="map__name">{isl.name}</h3>
                    <p className="map__detail">{isl.detail}</p>
                    <div className="map__meta">
                      {isl.dates && <span className="tag">{isl.dates}</span>}
                      {isl.place && (
                        <span className="map__place">
                          <FaMapMarkerAlt aria-hidden="true" /> {isl.place}
                        </span>
                      )}
                      {isl.remote && <span className="tag map__tag--remote">remote</span>}
                      {isl.current && <span className="tag map__tag--now">now!</span>}
                    </div>
                    {isl.points && (
                      <ul className="map__points">
                        {isl.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    )}
                    {isl.stamp && <span className="map__stamp">{isl.stamp}</span>}
                  </article>
                  </div>
                </li>
              );
            })}
          </ol>

          <Creature
            kind="tentacle"
            name="The sea tentacle"
            says={["I live here. rent is free.", "have you tried turning the ocean off and on again?"]}
            size={130}
            className="map__monster"
          />
        </div>

        {/* ---------- Side quests: little islets ---------- */}
        <div className="map__islets">
          <h3 className="map__islets-title hand-label" data-reveal="write">
            little islands she stopped at along the way:
          </h3>
          <ul className="map__islet-list">
            {JOBS.map((job, i) => (
              <li key={job.title} data-reveal="drop" style={{ "--d": `${i * 120}ms`, "--drop-rot": `${i % 2 ? 8 : -8}deg` }}>
                <article className="map__islet" style={{ "--land": ["var(--flesh)", "var(--lavender)", "var(--sky)"][i % 3] }}>
                  <h4>{job.title}</h4>
                  <p>{job.description}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
