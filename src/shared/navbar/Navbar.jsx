import { NavLink } from "react-router-dom";
import "./Navbar.css";

const NAV_LINKS = [
  { to: "/", label: "Projects", variant: "projects", end: true },
  { to: "/resume", label: "Resume", variant: "resume" },
];

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main">
      <ul className="navbar__links">
        {NAV_LINKS.map(({ to, label, variant, end }) => (
          <li key={to}>
            <NavLink to={to} end={end} className={`navbar__link navbar__link--${variant}`}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Search is a visual placeholder for now: it is not wired to any results yet. */}
      <input
        className="navbar__search"
        type="search"
        placeholder="Search..."
        aria-label="Search"
      />
    </nav>
  );
}

export default Navbar;
