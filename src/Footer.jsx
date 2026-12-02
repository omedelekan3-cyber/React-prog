import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <a className="footer-brand" href="#home" aria-label="CinéKids, retour en haut">
          Ciné<span>Kids</span>
        </a>
        <nav className="footer-navigation" aria-label="Navigation de pied de page">
          <a href="#home">Accueil</a>
          <a href="#films">Films</a>
          <a href="#about">À propos</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
      <p className="copyright">© 2025 CinéKids. Tous droits réservés.</p>
    </footer>
  );
}

export default Footer;
