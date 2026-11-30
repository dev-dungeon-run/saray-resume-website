import { SKILL_GROUPS } from "../data/portfolio.js";
import Goo from "../components/Goo.jsx";
import SceneHeader from "../components/SceneHeader.jsx";
import Flask from "../components/Flask.jsx";
import TechIcon from "../components/TechIcon.jsx";
import Creature from "../components/creatures/Creature.jsx";
// Each skill group gets its own glassware, liquid and fill level
const VESSELS = [
  { shape: "erlenmeyer", liquid: "var(--hotpink)", level: 0.6 },
  { shape: "round", liquid: "var(--chartreuse)", level: 0.55 },
  { shape: "beaker", liquid: "var(--teal)", level: 0.62 },
  { shape: "round", liquid: "var(--lavender)", level: 0.5 },
  { shape: "erlenmeyer", liquid: "var(--salmon)", level: 0.55 },
  { shape: "beaker", liquid: "var(--sage)", level: 0.45 },
  { shape: "erlenmeyer", liquid: "var(--butter)", level: 0.5 },
  { shape: "round", liquid: "var(--sky)", level: 0.6 },
];

/** Location 3 — the laboratory where her skills bubble away. */
export default function Lab() {
  return (
    <section id="lab" className="scene lab grainy" style={{ "--scene-bg": "var(--teal-dark)", "--scene-fg": "var(--cream)" }} aria-labelledby="lab-title" tabIndex={-1}>
      <Goo variant={1} />
      <div className="lab__tiles" aria-hidden="true" />
      <div className="lab__glow" aria-hidden="true" data-parallax="0.15" />

      <div className="scene__inner">
        <SceneHeader
          id="lab-title"
          kicker="now entering: the Laboratory"
          title="The Lab"
          intro="Every tool she works with, kept in jars. Some of them blink. Hover a flask to stir it up."
          carrier="snoot"
          carrierName="Snoot, the lab assistant"
          carrierSays={["I'm the lab assistant. I assist mostly by sniffing.", "the pink one bites. the others just stare."]}
          from="left"
        />

        <ul className="lab__shelf">
          {SKILL_GROUPS.map((group, i) => {
            const v = VESSELS[i % VESSELS.length];
            return (
              <li key={group.title} className="lab__station" data-reveal="drop" style={{ "--d": `${i * 90}ms`, "--drop-rot": `${i % 2 ? 10 : -10}deg` }}>
                <article className="lab__item">
                  <div className="lab__vessel">
                    <Flask shape={v.shape} liquid={v.liquid} level={v.level} />
                    <span className="lab__label" style={{ "--tilt": `${i % 2 ? 4 : -4}deg` }}>
                      {group.title}
                    </span>
                  </div>
                  <ul className="lab__ingredients" aria-label={group.title}>
                    {group.items.map((item, j) => (
                      <li key={item.name} className="lab__vial" style={{ "--j": j }}>
                        <TechIcon name={item.icon} className="lab__vial-icon" />
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ul>
      </div>

      <Creature
        kind="tentacle"
        name="A curious tentacle"
        says={["…", "don't mind me. just borrowing a beaker.", "I'm not in the code. I'm IN the lab."]}
        size={150}
        className="lab__tentacle"
      />
    </section>
  );
}
