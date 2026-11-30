import { useEffect, useState } from "react";
import { FiArrowUpRight, FiArrowDownRight, FiCopy, FiCheck, FiArrowUp } from "react-icons/fi";
import { CONTACT, PROFILE } from "../data/portfolio.js";
import { scrollToChapter } from "../lib/motion.js";
import "./Contact.css";

const CHANNELS = [
  { label: "LinkedIn", value: CONTACT.linkedin.label, href: CONTACT.linkedin.href, external: true },
  { label: "GitHub", value: CONTACT.github.label, href: CONTACT.github.href, external: true },
  { label: "Résumé", value: "PDF download", href: CONTACT.cv.href, download: CONTACT.cv.fileName },
  { label: "Phone", value: CONTACT.phone.label, href: CONTACT.phone.href },
  { label: "Location", value: CONTACT.location.label, href: CONTACT.location.href, external: true },
];

/** Copy-to-clipboard with a short "Copied" confirmation. */
function CopyEmail() {
  const [state, setState] = useState("idle"); // idle | copied | failed

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setState("copied");
    } catch {
      // Older browsers / insecure contexts: fall back to a hidden textarea
      const ta = document.createElement("textarea");
      ta.value = CONTACT.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      setState(ok ? "copied" : "failed");
    }
  };

  return (
    <button type="button" className="contact__copy" onClick={copy}>
      {state === "copied" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy" : "Copy"}</span>
    </button>
  );
}

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="section section--dark contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="container">
        <p className="eyebrow" data-reveal="up">
          <span className="eyebrow__index">05</span>
          <span aria-hidden="true">—</span>
          Contact
        </p>

        <h2 id="contact-title" className="contact__title" data-reveal="up" style={{ "--d": "60ms" }}>
          Have a role, a project <br />
          or a question? <span className="serif">Let&rsquo;s talk.</span>
        </h2>

        <div className="contact__email-row" data-reveal="up" style={{ "--d": "120ms" }}>
          <a className="contact__email" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
            <FiArrowUpRight aria-hidden="true" />
          </a>
          <CopyEmail />
        </div>

        <ul className="contact__channels" data-reveal="up" style={{ "--d": "180ms" }}>
          {CHANNELS.map((c) => (
            <li key={c.label}>
              <a
                className="contact__channel"
                href={c.href}
                download={c.download}
                {...(c.external && { target: "_blank", rel: "noreferrer" })}
              >
                <span className="contact__label">{c.label}</span>
                <span className="contact__value">{c.value}</span>
                {c.download ? <FiArrowDownRight aria-hidden="true" /> : <FiArrowUpRight aria-hidden="true" />}
                {c.external && <span className="visually-hidden"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>

        <footer className="contact__footer">
          <p>
            © {year} {PROFILE.fullName}
          </p>
          <p className="contact__built">Built with React &amp; Vite</p>
          <button type="button" className="contact__top" onClick={() => scrollToChapter("top")}>
            Back to top <FiArrowUp aria-hidden="true" />
          </button>
        </footer>
      </div>
    </section>
  );
}
