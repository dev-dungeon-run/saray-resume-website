import Creature from "./creatures/Creature.jsx";
import "./SceneHeader.css";

/**
 * The title of a location. A creature walks in from the side carrying a
 * wooden sign with the location's name on it, then the title lands.
 *
 * from: "left" | "right" — where the sign-carrier walks in from
 */
export default function SceneHeader({ id, kicker, title, intro, carrier, carrierName, carrierSays, from = "left", align = "left" }) {
  return (
    <header className={`scene-header scene-header--${align}`}>
      <div
        className={`scene-header__sign-wrap scene-header__sign-wrap--${from}`}
        data-reveal="slide"
        style={{ "--slide-x": from === "left" ? "-60vw" : "60vw", "--slide-rot": "0deg" }}
      >
        <Creature kind={carrier} name={carrierName} says={carrierSays} size={92} side={from === "left" ? "right" : "left"} className="scene-header__carrier" />
        <div className="scene-header__sign" aria-hidden="true">
          <span>{kicker}</span>
          <i className="scene-header__post" />
        </div>
      </div>

      <h2 id={id} className="blob-title scene-header__title" data-reveal="drop" style={{ "--d": "450ms", "--drop-rot": "-6deg" }}>
        {title}
      </h2>
      {intro && (
        <p className="scene-intro" data-reveal="up" style={{ "--d": "650ms" }}>
          {intro}
        </p>
      )}
    </header>
  );
}
