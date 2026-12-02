import "./Navbare.css";
import { useState } from "react";

function Navbare() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar-inner" aria-label="Navigation principale">
        <a className="brand" href="#home" aria-label="CinéKids, accueil">
          <span className="brand-icon" aria-hidden="true">🎬</span>
          <span>Ciné<span className="brand-accent">Kids</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <div
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          <a className="active" href="#home" onClick={() => setMenuOpen(false)}>Accueil</a>
          <a href="#films" onClick={() => setMenuOpen(false)}>Films</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>À propos</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      </nav>
    </header>
  );
}

export default Navbare;