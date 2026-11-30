import { SKILL_GROUPS } from "../data/portfolio.js";
import SectionHead from "../components/SectionHead.jsx";
import TechIcon from "../components/TechIcon.jsx";
import "./Skills.css";

// Bento layout: how many of the 6 grid columns each group spans (desktop)
const SPANS = [3, 3, 2, 2, 2, 3, 3];

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="container">
        <SectionHead
          id="skills-title"
          index="02"
          label="Toolkit"
          title={
            <>
              The tools I <span className="serif">build with.</span>
            </>
          }
          lede="Grouped by what they're for. No made-up percentages — just what I use."
        />

        <ul className="skills__grid">
          {SKILL_GROUPS.map((group, i) => (
            <li
              key={group.title}
              className="skills__cell"
              style={{ "--span": SPANS[i % SPANS.length], "--d": `${(i % 3) * 70}ms` }}
              data-reveal="up"
            >
              <article className="skills__card">
              <div className="skills__head">
                <span className="skills__index">{String(i + 1).padStart(2, "0")}</span>
                <span className="skills__count">
                  {group.items.length} {group.items.length === 1 ? "tool" : "tools"}
                </span>
              </div>
              <h3 className="skills__title">{group.title}</h3>
              {/* two columns only when there's room: wide cards with 4+ tools, or 5+ tools anywhere */}
              <ul
                className={`skills__items ${
                  group.items.length > 4 || (group.items.length > 3 && SPANS[i % SPANS.length] >= 3) ? "skills__items--two" : ""
                }`}
              >
                {group.items.map((item) => (
                  <li key={item.name}>
                    <TechIcon name={item.icon} className="skills__icon" />
                    {item.name}
                  </li>
                ))}
              </ul>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
