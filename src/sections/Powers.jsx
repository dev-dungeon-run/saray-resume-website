import { SKILL_GROUPS } from "../data/portfolio.js";
import ChapterHeader from "../components/ChapterHeader.jsx";
import TechIcon from "../components/TechIcon.jsx";
import { useTilt } from "../lib/useTilt.js";
import "./Powers.css";

function PowerCard({ group, index }) {
  const tilt = useTilt(10);
  // Cards land fanned out at slightly different angles, like a dealt hand
  const rest = [-3, 2, -1.5, 3, -2.5, 1.5, -1][index % 7];

  return (
    <li
      className="power-slot"
      data-reveal="pop"
      style={{ "--d": `${index * 90}ms`, "--pop-rot": `${rest * 6}deg` }}
    >
      <article className={`power-card c-${group.color}`} style={{ "--rest": `${rest}deg` }} {...tilt}>
        <header className="power-card__head">
          <span className="power-card__no">No. {String(index + 1).padStart(2, "0")}</span>
          <h3 className="power-card__title">{group.title}</h3>
        </header>

        <div className="power-card__art halftone" aria-hidden="true">
          <span className="power-card__sfx sfx">{group.sfx}</span>
        </div>

        <ul className="power-card__list">
          {group.items.map((item, i) => (
            <li key={item.name} className="power-chip" style={{ "--i": i }}>
              <TechIcon name={item.icon} className="power-chip__icon" />
              {item.name}
            </li>
          ))}
        </ul>

        <footer className="power-card__foot">
          {group.items.length} {group.items.length === 1 ? "power" : "powers"} unlocked
        </footer>
      </article>
    </li>
  );
}

export default function Powers() {
  return (
    <section id="powers" className="chapter powers halftone" aria-labelledby="powers-title" tabIndex={-1}>
      <div className="chapter__inner">
        <ChapterHeader
          number="2"
          title="Power-Ups"
          id="powers-title"
          kicker="Every hero needs an arsenal. Hover or tap a card to power it up."
          sfx="ZAP!"
        />

        <ul className="powers__deck">
          {SKILL_GROUPS.map((group, i) => (
            <PowerCard key={group.title} group={group} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
