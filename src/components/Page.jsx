import Doodle from "./Doodle.jsx";
import "./Page.css";

/**
 * One sheet of the sketchbook: spiral binding, paper type, a page number,
 * and a handwritten title that writes itself in with a scribbled underline.
 *
 * paper: plain | grid | lined | kraft | blue | pink | mint | dots
 */
export default function Page({ id, number, title, kicker, paper = "plain", className = "", children }) {
  const titleId = `${id}-title`;

  return (
    <section id={id} className={`page ${className}`} aria-labelledby={titleId} tabIndex={-1}>
      <div className={`page__sheet paper-${paper} grain`} data-reveal="up">
        <header className="page__head">
          <p className="page__num" aria-hidden="true">
            p. {number}
          </p>
          <h2 id={titleId} className="page__title">
            <span data-reveal="write" style={{ "--d": "200ms" }}>
              {title}
            </span>
          </h2>
          <Doodle shape="loop" color="var(--tomato)" stroke={4} className="page__underline" delay={900} stretch />
          {kicker && (
            <p className="page__kicker" data-reveal="up" style={{ "--d": "500ms" }}>
              {kicker}
            </p>
          )}
        </header>

        {children}
      </div>
    </section>
  );
}
