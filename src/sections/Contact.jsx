import { useEffect, useState } from "react";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaFileDownload, FaMapMarkerAlt, FaCopy, FaArrowUp } from "react-icons/fa";
import { ART, CONTACT, PROFILE } from "../data/portfolio.js";
import { scrollToChapter } from "../lib/motion.js";
import ChapterHeader from "../components/ChapterHeader.jsx";
import "./Contact.css";

const LINKS = [
  { sfx: "Write!", label: "Email", detail: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: FaEnvelope, color: "yellow" },
  { sfx: "Ring!", label: "Call", detail: CONTACT.phone.label, href: CONTACT.phone.href, icon: FaPhone, color: "pink" },
  { sfx: "Fork!", label: "GitHub", detail: CONTACT.github.label, href: CONTACT.github.href, icon: FaGithub, color: "green", external: true },
  { sfx: "Link!", label: "LinkedIn", detail: CONTACT.linkedin.label, href: CONTACT.linkedin.href, icon: FaLinkedin, color: "blue", external: true },
  { sfx: "Grab!", label: "Download CV", detail: "PDF", href: CONTACT.cv.href, icon: FaFileDownload, color: "orange", download: CONTACT.cv.fileName },
  { sfx: "Find!", label: "Location", detail: CONTACT.location.label, href: CONTACT.location.href, icon: FaMapMarkerAlt, color: "purple", external: true },
];

function CopyEmail() {
  const [state, setState] = useState("idle"); // idle | copied | failed

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 1800);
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
    <button type="button" className="btn btn--paper contact__copy" onClick={copy}>
      <FaCopy aria-hidden="true" />
      <span aria-live="polite">{state === "copied" ? "Copied!" : state === "failed" ? "Couldn't copy" : "Copy my email"}</span>
    </button>
  );
}

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="chapter contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact__night" aria-hidden="true" data-parallax="0.2">
        <img src={ART.nightHouse} alt="" loading="lazy" decoding="async" />
      </div>

      <div className="chapter__inner">
        <ChapterHeader number="6" title="To Be Continued…" id="contact-title" tone="dark" sfx="KNOCK KNOCK!" />

        <div className="contact__layout">
          <div className="contact__talk" data-reveal="up">
            <p className="contact__bubble bubble">
              The next chapter could have <em>you</em> in it. Got a project, a question, or just want to say hi? My
              inbox is open!
            </p>
            <p className="contact__sign">— {PROFILE.firstName}</p>
            <CopyEmail />
          </div>

          <ul className="contact__stickers">
            {LINKS.map((l, i) => (
              <li key={l.label} data-reveal="pop" style={{ "--d": `${i * 80}ms`, "--pop-rot": `${i % 2 ? 18 : -18}deg` }}>
                <a
                  className={`sticker c-${l.color}`}
                  href={l.href}
                  download={l.download}
                  style={{ "--tilt": `${i % 2 ? 2.5 : -2.5}deg` }}
                  {...(l.external && { target: "_blank", rel: "noreferrer" })}
                >
                  <span className="sticker__sfx" aria-hidden="true">
                    {l.sfx}
                  </span>
                  <l.icon className="sticker__icon" aria-hidden="true" />
                  <span className="sticker__label">{l.label}</span>
                  <span className="sticker__detail">{l.detail}</span>
                  {l.external && <span className="visually-hidden"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Footer: a tiny closing strip ---------- */}
        <footer className="contact__footer">
          <ol className="end-strip" aria-label="The end">
            <li className="end-strip__panel" data-reveal="up">The</li>
            <li className="end-strip__panel end-strip__panel--big" data-reveal="up" style={{ "--d": "120ms" }}>
              End
            </li>
            <li className="end-strip__panel" data-reveal="up" style={{ "--d": "240ms" }}>
              ?
            </li>
            <li className="end-strip__panel end-strip__panel--btn" data-reveal="up" style={{ "--d": "360ms" }}>
              <button type="button" onClick={() => scrollToChapter("cover")}>
                <FaArrowUp aria-hidden="true" /> Read it again
              </button>
            </li>
          </ol>
          <p className="contact__copyright">
            © {year} {PROFILE.fullName} · Hand-coded with React &amp; a lot of ink
          </p>
        </footer>
      </div>
    </section>
  );
}
