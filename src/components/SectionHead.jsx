/**
 * Section header: "01 — About" in mono on the left, the title (and an
 * optional lede) on the right, with a hairline underneath.
 */
export default function SectionHead({ id, index, label, title, lede }) {
  return (
    <header className="section-head" data-reveal="up">
      <p className="eyebrow">
        <span className="eyebrow__index">{index}</span>
        <span aria-hidden="true">—</span>
        {label}
      </p>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lede && <p className="section-lede">{lede}</p>}
    </header>
  );
}
