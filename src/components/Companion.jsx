import { useCallback, useEffect, useRef, useState } from "react";
import { Gloop } from "./creatures/creatureArt.jsx";
import { fly, FLY_EATEN } from "../lib/fly.js";
import { hasFinePointer, prefersReducedMotion } from "../lib/motion.js";
import "./Companion.css";

// What Gloop says when you arrive somewhere new
const LOCATION_LINES = {
  cover: "psst! I'm Gloop. I'll show you around.",
  about: "the Field Guide! she's been officially catalogued. extremely rare species.",
  lab: "welcome to the lab. don't lick anything. (I already did.)",
  vault: "the Invention Vault! push a button. I dare you.",
  map: "the map! she's travelled far. I've mostly sat on this lily pad.",
  transmitter: "the Transmitter. send her a signal — she'd love to hear from you.",
};

// Random things Gloop says when clicked
const QUIPS = [
  "ribbit. (that's frog for 'nice to meet you')",
  "I'm not a mascot. I'm a colleague.",
  "the tie means I'm business casual.",
  "Saray speaks 3 languages. I speak frog.",
  "have you seen my fly? it was here a second ago.",
  "do not trust the tentacle.",
  "boop.",
  "I would like to file a complaint about gravity.",
];

/**
 * Gloop, the frog who lives in the corner of the Weirdlands.
 *  • eyes follow the cursor and blink (shared [data-eye] tracking)
 *  • comments when you enter a new location; says random things when clicked
 *  • ducks out of sight when you scroll really fast
 *  • dozes off if you leave him alone for a while
 *  • every so often does something unexpected (eats the fly, puts on sunglasses…)
 *  • "shoo" tucks him away; click again to bring him back
 */
export default function Companion({ active }) {
  const [msg, setMsg] = useState("");
  const [hiding, setHiding] = useState(false);
  const [asleep, setAsleep] = useState(false);
  const [cool, setCool] = useState(false);
  const [snap, setSnap] = useState(null); // { angle, len } while the tongue is out
  const [tucked, setTucked] = useState(false);
  const frogRef = useRef(null);
  const quipIndex = useRef(0);
  const lastActive = useRef(null);

  const say = useCallback((text) => setMsg(text), []);

  // Messages fade after a few seconds
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(""), Math.max(3500, msg.length * 70));
    return () => clearTimeout(t);
  }, [msg]);

  // A line for each new location (the first one waits a moment)
  useEffect(() => {
    if (!active || active === lastActive.current || tucked) return;
    const first = lastActive.current === null;
    lastActive.current = active;
    const t = setTimeout(() => say(LOCATION_LINES[active] ?? ""), first ? 1600 : 350);
    return () => clearTimeout(t);
  }, [active, tucked, say]);

  // Duck when scrolling fast; fall asleep when nothing happens for a while
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let calm = 0;
    let idle = 0;

    const wake = () => {
      setAsleep(false);
      clearTimeout(idle);
      idle = setTimeout(() => setAsleep(true), 40000);
    };

    const onScroll = () => {
      const now = performance.now();
      const speed = Math.abs(window.scrollY - lastY) / Math.max(now - lastT, 1);
      lastY = window.scrollY;
      lastT = now;
      if (speed > 3) setHiding(true);
      clearTimeout(calm);
      calm = setTimeout(() => setHiding(false), 650);
      wake();
    };

    wake();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", wake, { passive: true });
    window.addEventListener("keydown", wake);
    return () => {
      clearTimeout(calm);
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("keydown", wake);
    };
  }, []);

  // Something unexpected, every 20–35 seconds
  useEffect(() => {
    if (prefersReducedMotion() || tucked) return;
    let timer = 0;

    const surprise = () => {
      const frog = frogRef.current;
      if (frog && fly.alive && hasFinePointer() && Math.random() < 0.6) {
        // Tongue snap at the fly
        const r = frog.getBoundingClientRect();
        const mx = r.left + r.width * 0.5;
        const my = r.top + r.height * 0.64;
        const dx = fly.x - mx;
        const dy = fly.y - my;
        const len = Math.hypot(dx, dy);
        if (len < 900) {
          setSnap({ angle: Math.atan2(dy, dx), len });
          setTimeout(() => window.dispatchEvent(new Event(FLY_EATEN)), 170);
          setTimeout(() => {
            setSnap(null);
            say("*gulp* …you saw nothing.");
          }, 420);
          return;
        }
      }
      if (Math.random() < 0.5) {
        setCool(true);
        say("be cool. be cool.");
        setTimeout(() => setCool(false), 5000);
      } else {
        say(QUIPS[Math.floor(Math.random() * QUIPS.length)]);
      }
    };

    const schedule = () => {
      timer = setTimeout(() => {
        surprise();
        schedule();
      }, 20000 + Math.random() * 15000);
    };
    schedule();
    return () => clearTimeout(timer);
  }, [tucked, say]);

  const onFrogClick = () => {
    if (tucked) {
      setTucked(false);
      say("I'm back! did you miss me? (you did.)");
      return;
    }
    setAsleep(false);
    say(QUIPS[quipIndex.current % QUIPS.length]);
    quipIndex.current += 1;
  };

  const classes = [
    "companion",
    hiding && !tucked && "is-hiding",
    asleep && "is-asleep",
    cool && "is-cool",
    snap && "is-snapping",
    msg && "is-talking",
    tucked && "is-tucked",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <aside className={classes} aria-label="Gloop, the frog companion">
      <p className="companion__bubble speech" role="status">
        {tucked ? "" : msg}
      </p>

      <button
        ref={frogRef}
        type="button"
        className="companion__frog"
        onClick={onFrogClick}
        aria-label={tucked ? "Bring Gloop the frog back" : "Gloop the frog — click for a comment"}
      >
        {snap && (
          <span
            className="companion__tongue"
            style={{ "--angle": `${snap.angle}rad`, "--len": `${snap.len}px` }}
            aria-hidden="true"
          />
        )}
        <svg viewBox="0 0 160 160" aria-hidden="true" focusable="false">
          <Gloop />
          <g className="companion__shades">
            <path d="M30 58 L130 58 L126 70 C 124 80 106 82 98 74 L90 64 L70 64 L62 74 C 54 82 36 80 34 70 Z" fill="var(--ink)" />
            <path d="M40 62 L56 62" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          </g>
          <g className="companion__zzz" fill="var(--cream)" stroke="var(--ink)" strokeWidth="1.5" fontFamily="Gochi Hand, cursive" fontSize="22">
            <text x="118" y="36">z</text>
            <text x="132" y="20" fontSize="16">z</text>
          </g>
        </svg>
      </button>

      {!tucked && (
        <button type="button" className="companion__shoo" onClick={() => setTucked(true)}>
          shoo
        </button>
      )}
    </aside>
  );
}
