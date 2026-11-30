import { FaExternalLinkAlt } from "react-icons/fa";
import { MISSIONS } from "../data/portfolio.js";
import ChapterHeader from "../components/ChapterHeader.jsx";
import Starburst from "../components/Starburst.jsx";
import { useTilt } from "../lib/useTilt.js";
import "./Missions.css";

function MissionPanel({ mission, number }) {
  const tilt = useTilt(5);
  const live = mission.status === "live";
  const label = `Mission ${String(number).padStart(2, "0")}`;

  return (
    <li
      className={`mission-slot mission-slot--${live ? "live" : "soon"}`}
      data-reveal={live ? "wipe" : "pop"}
      style={{ "--d": `${(number - 1) * 110}ms` }}
    >
      <article className={`mission ${live ? "mission--live" : "mission--soon"}`} {...(live ? tilt : {})}>
        <figure className="mission__art">
          <img src={mission.image} alt="" loading="lazy" decoding="async" />
        </figure>

        <p className="mission__caption caption">{label}</p>

        {live ? (
          <>
            <div className="mission__burst" aria-hidden="true">
              <Starburst color="var(--yellow)" size="120px" spikes={12} decorative>
                {mission.sfx}
              </Starburst>
            </div>

            <div className="mission__info">
              <h3 className="mission__title">{mission.title}</h3>

              {mission.tech.length > 0 && (
                <ul className="mission__tech" aria-label="Built with">
                  {mission.tech.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              {mission.description && <p className="mission__desc">{mission.description}</p>}
              {mission.contribution && (
                <p className="mission__role">
                  <strong>My part:</strong> {mission.contribution}
                </p>
              )}

              <a className="btn btn--red mission__link" href={mission.url} target="_blank" rel="noreferrer">
                {mission.linkLabel} <FaExternalLinkAlt aria-hidden="true" />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </>
        ) : (
          <div className="mission__soon">
            <span className="mission__stamp">Next issue!</span>
            <h3 className="mission__soon-title">{mission.title}</h3>
            <p>Currently in the sketchbook.</p>
          </div>
        )}
      </article>
    </li>
  );
}

export default function Missions() {
  const live = MISSIONS.filter((m) => m.status === "live");
  const soon = MISSIONS.filter((m) => m.status !== "live");

  return (
    <section id="missions" className="chapter missions" aria-labelledby="missions-title" tabIndex={-1}>
      <div className="missions__bg pop-dots" aria-hidden="true" data-parallax="0.12" />

      <div className="chapter__inner">
        <ChapterHeader
          number="3"
          title="The Missions"
          id="missions-title"
          tone="dark"
          kicker="Each project is a panel of the story. Hover one to bring it to life; more pages are on the way."
          sfx="BOOM!"
        />

        <ul className="missions__page">
          {live.map((m, i) => (
            <MissionPanel key={m.id} mission={m} number={i + 1} />
          ))}
        </ul>

        <h3 className="missions__subhead" data-reveal="left">
          Coming soon to a browser near you…
        </h3>

        <ul className="missions__page missions__page--soon">
          {soon.map((m, i) => (
            <MissionPanel key={m.id} mission={m} number={live.length + i + 1} />
          ))}
        </ul>
      </div>
    </section>
  );
}
