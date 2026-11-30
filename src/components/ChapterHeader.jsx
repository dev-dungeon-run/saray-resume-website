import "./ChapterHeader.css";

/**
 * "CHAPTER 2 — POWER-UPS" title card. Letters pop in one by one
 * when the header scrolls into view, then a sound effect slams on.
 */
export default function ChapterHeader({ number, title, kicker, sfx, tone = "light", id }) {
  const words = title.split(" ");
  const letterCount = title.replace(/ /g, "").length;
  let index = 0; // running letter index across words, for the stagger delay

  return (
    <header className={`chapter-header chapter-header--${tone}`}>
      <div className="chapter-header__number" data-reveal="left">
        <span>Chapter</span>
        <strong>{number}</strong>
      </div>

      <h2 className="chapter-header__title" id={id} aria-label={title}>
        {words.map((word, w) => (
          <span key={w} className="chapter-header__word" aria-hidden="true">
            {[...word].map((ch) => {
              const i = index++;
              return (
                <span
                  key={i}
                  className="chapter-header__letter"
                  data-reveal="pop"
                  style={{ "--d": `${i * 35}ms`, "--pop-rot": `${i % 2 ? 12 : -12}deg` }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
        ))}
      </h2>

      {kicker && (
        <p className="chapter-header__kicker" data-reveal="up" style={{ "--d": "250ms" }}>
          {kicker}
        </p>
      )}

      {sfx && (
        <div className="chapter-header__sfx-wrap" data-reveal="slam" style={{ "--d": `${letterCount * 35 + 150}ms` }} aria-hidden="true">
          <span className="chapter-header__sfx sfx">{sfx}</span>
        </div>
      )}
    </header>
  );
}
