import { SKILL_GROUPS } from "../data/portfolio.js";
import Page from "../components/Page.jsx";
import TechIcon from "../components/TechIcon.jsx";
import ToolObject from "../components/ToolObject.jsx";
import Doodle from "../components/Doodle.jsx";
import HiddenCritter from "../components/HiddenCritter.jsx";
// Each scrap gets its own paper, tape and tilt so the page looks collaged by hand
const SCRAPS = [
  { paper: "paper-blue", tape: "tape--mustard", tilt: -2.5 },
  { paper: "paper-plain", tape: "tape--dots", tilt: 2 },
  { paper: "paper-butter", tape: "tape--blue", tilt: -1 },
  { paper: "paper-grid", tape: "", tilt: 3 },
  { paper: "paper-pink", tape: "tape--mint", tilt: -3 },
  { paper: "paper-lilac", tape: "tape--mustard", tilt: 1.5 },
  { paper: "paper-mint", tape: "tape--dots", tilt: -1.5 },
];

const NOTES = {
  pencils: "the languages I write in",
  plant: "things I grow apps with",
  toolbox: "always in my bag",
  jars: "where the data lives",
  palette: "for the pretty parts",
  gamepad: "for fun (and learning)",
  magnifier: "bug hunting gear",
  robot: "my AI sidekicks",
};

/** Page 03 — skills as collage scraps, each with a drawn object. */
export default function Toolbox() {
  return (
    <Page
      id="toolbox"
      number="03"
      title="my toolbox"
      paper="kraft"
      kicker="Everything I reach for when I'm building something. Hover a scrap to wake it up."
    >
      <ul className="toolbox__board">
        {SKILL_GROUPS.map((group, i) => {
          const s = SCRAPS[i % SCRAPS.length];
          return (
            <li
              key={group.title}
              className="toolbox__slot scrap-shadow"
              data-reveal="slide"
              style={{ "--d": `${i * 90}ms`, "--slide-x": `${i % 2 ? 120 : -120}px`, "--slide-rot": `${i % 2 ? 8 : -8}deg`, "--tilt": `${s.tilt}deg` }}
            >
              <span className={`tape ${s.tape} toolbox__tape`} />
              <article className={`toolbox__scrap scrap ${s.paper}`}>
                <div className="toolbox__object">
                  <ToolObject kind={group.object} size={110} />
                </div>
                <h3 className="toolbox__title">{group.title}</h3>
                <p className="toolbox__note note note--blue">{NOTES[group.object]}</p>
                <ul className="toolbox__items">
                  {group.items.map((item, j) => (
                    <li key={item.name} className="sticker toolbox__item" style={{ "--j": j, "--tilt": `${(j % 3) - 1}deg` }}>
                      <TechIcon name={item.icon} className="toolbox__icon" />
                      {item.name}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          );
        })}
      </ul>

      <Doodle shape="scribble" size={110} color="rgba(29,26,26,0.35)" className="toolbox__scribble" delay={400} />
      <HiddenCritter id="toolbox" kind="housey" edge="bottom" size={70} style={{ right: "12%" }} />
    </Page>
  );
}
