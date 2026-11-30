import { useEffect, useState } from "react";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaFileDownload, FaMapMarkerAlt, FaSatelliteDish, FaArrowUp } from "react-icons/fa";
import { CONTACT, PROFILE } from "../data/portfolio.js";
import { scrollToChapter } from "../lib/motion.js";
import Goo from "../components/Goo.jsx";
import SceneHeader from "../components/SceneHeader.jsx";
import Creature from "../components/creatures/Creature.jsx";
import "./Transmitter.css";

const CHANNELS = [
  { label: "email", detail: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: FaEnvelope, color: "var(--bubblegum)" },
  { label: "call", detail: CONTACT.phone.label, href: CONTACT.phone.href, icon: FaPhone, color: "var(--chartreuse)" },
  { label: "github", detail: CONTACT.github.label, href: CONTACT.github.href, icon: FaGithub, color: "var(--teal)", external: true },
  { label: "linkedin", detail: CONTACT.linkedin.label, href: CONTACT.linkedin.href, icon: FaLinkedin, color: "var(--sky)", external: true },
  { label: "CV", detail: "PDF download", href: CONTACT.cv.href, icon: FaFileDownload, color: "var(--salmon)", download: CONTACT.cv.fileName },
  { label: "locate", detail: CONTACT.location.label, href: CONTACT.location.href, icon: FaMapMarkerAlt, color: "var(--lavender)", external: true },
];

// Everyone shows up at the end
const CROWD = [
  { kind: "snoot", size: 120, says: "bye! come back with snacks." },
  { kind: "molar", size: 150, says: "*waves with teeth*" },
  { kind: "trio", size: 110, says: "it was nice. I was only a little scared." },
  { kind: "stalky", size: 130, says: "all three of my eyes will miss you." },
  { kind: "skully", size: 90, says: "see you in the next portal." },
  { kind: "longneck", size: 130, says: "research concluded. 10/10 visit." },
  { kind: "peepers", size: 110, says: "we'll keep an eye on things. three, actually." },
  { kind: "floater", size: 100, says: "blub blub (goodbye)." },
];

/** Copies her email address and reports back on the station screen. */
function useCopyEmail() {
  const [state, setState] = useState("idle"); // idle | sent | failed

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 3200);
    return () => clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setState("sent");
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
      setState(ok ? "sent" : "failed");
    }
  };

  return [state, copy];
}

/** Location 6 — an alien communication station for getting in touch. */
export default function Transmitter() {
  const [signal, sendSignal] = useCopyEmail();
  const year = new Date().getFullYear();

  const screenText =
    signal === "sent"
      ? `SIGNAL SENT ✓ — her email is on your clipboard: ${CONTACT.email}`
      : signal === "failed"
        ? `SIGNAL LOST — copy it by hand: ${CONTACT.email}`
        : "STATUS: listening for friendly signals…";

  return (
    <section id="transmitter" className="scene transmitter grainy" style={{ "--scene-bg": "var(--plum)", "--scene-fg": "var(--cream)" }} aria-labelledby="transmitter-title" tabIndex={-1}>
      <Goo variant={1} />
      <div className="transmitter__stars" aria-hidden="true" data-parallax="0.2" />

      <div className="scene__inner">
        <SceneHeader
          id="transmitter-title"
          kicker="now entering: the Transmitter"
          title="Send a signal"
          intro="The station at the edge of the Weirdlands. Pick a channel — every one reaches her."
          carrier="stalky"
          carrierName="Stalky, the radio operator"
          carrierSays={["I'm the operator. all three eyes on the dials.", "beep boop. that's alien for 'hi'."]}
          from="right"
          align="center"
        />

        <div className={`station ${signal === "sent" ? "is-sending" : ""}`}>
          {/* the dish, with signal rings */}
          <div className="station__dish" aria-hidden="true">
            <span className="station__ring" />
            <span className="station__ring station__ring--2" />
            <span className="station__ring station__ring--3" />
            <FaSatelliteDish />
          </div>

          <div className="station__console weird-card" data-reveal="drop" style={{ "--drop-rot": "-4deg" }}>
            <p className="station__screen" role="status" aria-live="polite">
              <span>{screenText}</span>
            </p>

            <ul className="station__knobs">
              {CHANNELS.map((c, i) => (
                <li key={c.label} data-reveal="pop" style={{ "--d": `${200 + i * 80}ms` }}>
                  <a
                    className="knob"
                    href={c.href}
                    download={c.download}
                    style={{ "--knob": c.color, "--spin": `${i * 47}deg` }}
                    {...(c.external && { target: "_blank", rel: "noreferrer" })}
                  >
                    <span className="knob__dial" aria-hidden="true">
                      <c.icon />
                    </span>
                    <span className="knob__label">{c.label}</span>
                    <span className="knob__detail">{c.detail}</span>
                    {c.external && <span className="visually-hidden"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>

            <button type="button" className="blob-btn blob-btn--pink station__send" onClick={sendSignal}>
              <FaSatelliteDish aria-hidden="true" /> send a signal (copy my email)
            </button>
          </div>
        </div>
      </div>

      {/* ---------- The crowd ---------- */}
      <footer className="crowd">
        <p className="crowd__end blob-title" data-reveal="drop">
          the end. probably.
        </p>
        <div className="crowd__pile">
          {CROWD.map((c, i) => (
            <div key={c.kind} className="crowd__member" data-reveal="up" style={{ "--d": `${i * 70}ms`, "--i": i }}>
              <Creature kind={c.kind} name={`${c.kind}, waving goodbye`} says={c.says} size={c.size} side={i < CROWD.length / 2 ? "right" : "left"} />
            </div>
          ))}
        </div>
        <div className="crowd__bottom">
          <button type="button" className="blob-btn blob-btn--cream" onClick={() => scrollToChapter("cover")}>
            <FaArrowUp aria-hidden="true" /> back through the portal
          </button>
          <p className="crowd__copyright">
            © {year} {PROFILE.fullName} · every creature in here was drawn in code
          </p>
        </div>
      </footer>
    </section>
  );
}
