import { useEffect, useState } from "react";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaFileDownload, FaMapMarkerAlt, FaCopy, FaArrowUp, FaHeart } from "react-icons/fa";
import { CONTACT, PROFILE } from "../data/portfolio.js";
import { HIDDEN_TOTAL, useFound } from "../lib/found.js";
import { scrollToChapter } from "../lib/motion.js";
import Page from "../components/Page.jsx";
import Critter from "../components/Critter.jsx";
import Doodle from "../components/Doodle.jsx";
import HiddenCritter from "../components/HiddenCritter.jsx";
import "./Letter.css";

const STAMPS = [
  { label: "email", detail: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: FaEnvelope, bg: "var(--blush)", value: "1¢" },
  { label: "call", detail: CONTACT.phone.label, href: CONTACT.phone.href, icon: FaPhone, bg: "#fbe9b0", value: "2¢" },
  { label: "github", detail: CONTACT.github.label, href: CONTACT.github.href, icon: FaGithub, bg: "#cdeee4", value: "5¢", external: true },
  { label: "linkedin", detail: CONTACT.linkedin.label, href: CONTACT.linkedin.href, icon: FaLinkedin, bg: "var(--powder)", value: "10¢", external: true },
  { label: "my CV", detail: "PDF download", href: CONTACT.cv.href, icon: FaFileDownload, bg: "#e3d9f6", value: "25¢", download: CONTACT.cv.fileName },
  { label: "find me", detail: CONTACT.location.label, href: CONTACT.location.href, icon: FaMapMarkerAlt, bg: "#ffd8c9", value: "50¢", external: true },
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
    <button type="button" className="doodle-btn doodle-btn--mint" onClick={copy}>
      <FaCopy aria-hidden="true" />
      <span aria-live="polite">{state === "copied" ? "copied! ✓" : state === "failed" ? "couldn't copy :(" : "copy my email"}</span>
    </button>
  );
}

/** A message that appears once every hidden critter has been found. */
function AllFound() {
  const { found } = useFound();
  if (found.size < HIDDEN_TOTAL) return null;
  return (
    <p className="letter__all-found say" role="status">
      you found all {HIDDEN_TOTAL} hidden critters! you clearly pay attention to detail — let's work together? ✿
    </p>
  );
}

/** Page 06 — the last page: an envelope to open, and stamps to get in touch. */
export default function Letter() {
  const [open, setOpen] = useState(false);
  const year = new Date().getFullYear();

  return (
    <Page id="letter" number="06" title="write me a letter" paper="pink" kicker="The last page, for now. Open the envelope, or grab a stamp below.">
      <div className="letter__layout">
        {/* ---------- The envelope ---------- */}
        <div className={`envelope ${open ? "is-open" : ""}`} data-reveal="drop" style={{ "--drop-rot": "-8deg" }}>
          <div className="envelope__back paper-kraft" />

          <div className="envelope__letter paper-lined" aria-hidden={!open}>
            <p className="envelope__dear note note--ink">Dear you,</p>
            <p>
              thanks for flipping all the way to the last page! If you've got a project, a question, or you just want
              to say hi — my inbox is always open.
            </p>
            <p className="envelope__sign note">— {PROFILE.firstName} ♡</p>
          </div>

          <div className="envelope__front paper-kraft">
            <p className="envelope__to note note--ink">
              to: <span className="marker marker--pink">whoever is reading this</span>
            </p>
          </div>
          <div className="envelope__flap paper-kraft" aria-hidden="true" />

          <button
            type="button"
            className="envelope__seal"
            aria-expanded={open}
            aria-label={open ? "Close the envelope" : "Open the envelope to read the letter"}
            onClick={() => setOpen((o) => !o)}
          >
            <FaHeart aria-hidden="true" />
          </button>
          {!open && (
            <p className="envelope__hint note" aria-hidden="true">
              open me!
            </p>
          )}
        </div>

        {/* ---------- Stamps ---------- */}
        <div className="letter__stamps-area">
          <ul className="letter__stamps">
            {STAMPS.map((s, i) => (
              <li key={s.label} data-reveal="pop" style={{ "--d": `${i * 80}ms`, "--pop-rot": `${i % 2 ? 16 : -16}deg` }}>
                <a
                  className="stamp"
                  href={s.href}
                  download={s.download}
                  style={{ "--stamp-bg": s.bg, "--tilt": `${[-4, 3, -2, 5, -3, 2][i]}deg` }}
                  {...(s.external && { target: "_blank", rel: "noreferrer" })}
                >
                  <span className="stamp__inner">
                    <span className="stamp__value">{s.value}</span>
                    <s.icon className="stamp__icon" aria-hidden="true" />
                    <span className="stamp__label">{s.label}</span>
                    <span className="stamp__detail">
                      {/* let a long email address wrap neatly after a "." or before the "@" */}
                      {s.detail.includes("@")
                        ? s.detail.split(/(?<=\.)|(?=@)/).map((part, k) => (
                            <span key={k}>
                              {k > 0 && <wbr />}
                              {part}
                            </span>
                          ))
                        : s.detail}
                    </span>
                  </span>
                  {s.external && <span className="visually-hidden"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
          <div className="letter__copy" data-reveal="up">
            <CopyEmail />
            <Doodle shape="arrow-left" size={56} color="var(--tomato)" className="letter__copy-arrow" delay={300} />
            <p className="note letter__copy-note">easiest way to reach me</p>
          </div>
        </div>
      </div>

      <AllFound />

      {/* ---------- The end ---------- */}
      <footer className="letter__end">
        <p className="letter__the-end" data-reveal="write">
          the end <span>(for now)</span>
        </p>
        <div className="letter__wave" aria-label="The critters say bye">
          <Critter kind="inky" name="Inky" says="bye bye! come back soon" size={70} />
          <Critter kind="pip" name="Pip" says="tell your friends about her!" size={70} />
          <Critter kind="blink" name="Blink" says="👋 (that's me waving)" size={66} />
          <Critter kind="housey" name="Housey" says="the door's always open" size={70} side="left" />
        </div>
        <button type="button" className="doodle-btn doodle-btn--paper" onClick={() => scrollToChapter("cover")}>
          <FaArrowUp aria-hidden="true" /> back to page 1
        </button>
        <p className="letter__copyright">
          © {year} {PROFILE.fullName} · coded by hand, with a lot of doodling in between
        </p>
      </footer>

      <HiddenCritter id="letter" kind="inky" edge="bottom" size={70} style={{ left: "8%" }} />
    </Page>
  );
}
