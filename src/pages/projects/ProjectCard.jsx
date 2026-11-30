/**
 * A clickable comic panel with a background image and an info box.
 * Clicking the card (or pressing Enter/Space while it's focused) opens a pop-up.
 * Links inside the card should call e.stopPropagation() so they don't open it too.
 */
export default function ProjectCard({ image, tiled = false, grow, className = "", onOpen, children }) {
  const handleKeyDown = (e) => {
    if (e.target !== e.currentTarget) return; // inner links handle their own keys
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  };

  const classes = ["project-card", tiled && "project-card--tiled", className].filter(Boolean).join(" ");

  return (
    <div
      className={classes}
      style={{ "--card-image": `url("${image}")`, "--grow": grow }}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={handleKeyDown}
    >
      <div className="card-info">{children}</div>
    </div>
  );
}
