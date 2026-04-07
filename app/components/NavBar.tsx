import type { SiteContent } from "../lib/types";

export function NavBar({ nav }: { nav: SiteContent["nav"] }) {
  return (
    <nav className="navBar" aria-label="Keyboard navigation">
      <a href="#biography" className="navBarItem">
        <span className="navBarIcon">&#9632;</span>
        <span style={{ whiteSpace: "pre-line" }}>{nav.home}</span>
      </a>
      <a href="#experience" className="navBarItem">
        <span className="navBarIcon">&#9632;</span>
        <span style={{ whiteSpace: "pre-line" }}>{nav.exp}</span>
      </a>
      <span className="navBarItem">
        <span className="navBarIcon">&#9632;</span>
        <span style={{ whiteSpace: "pre-line" }}>{nav.pages}</span>
      </span>
      <a href="#contact" className="navBarItem">
        <span className="navBarIcon">&#9632;</span>
        <span style={{ whiteSpace: "pre-line" }}>{nav.contact}</span>
      </a>
    </nav>
  );
}
