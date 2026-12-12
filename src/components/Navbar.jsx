import { Menu } from "lucide-react";

export default function Navbar({ onMenu }) {
  return (
    <header className="fixed-controls">
      <button
        className="icon-button menu-toggle"
        onClick={onMenu}
        aria-label="Open navigation menu"
        type="button"
      >
        <Menu size={21} />
      </button>
      <a className="top-mark" href="#home" aria-label="Back to top">
        AS<span>.</span>
      </a>
    </header>
  );
}
