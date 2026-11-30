import { useEffect, useId } from "react";
import "./Modal.css";

/**
 * Comic-style pop-up card. Closes on: the Close button, clicking the
 * dimmed backdrop, or pressing Escape.
 */
export default function Modal({ title, children, onClose }) {
  const titleId = useId();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <h1 id={titleId}>{title}</h1>

        {children}

        {/* autoFocus moves keyboard focus into the dialog when it opens */}
        <button className="modal-card__close" onClick={onClose} autoFocus>
          Close
        </button>
      </div>
    </div>
  );
}
