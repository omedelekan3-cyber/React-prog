import "./Hero.css";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <h1 id="hero-title">
          Bienvenue au<br />
          Ciné<span>Kids</span> !
        </h1>
        <p>Le cinéma des enfants <span aria-hidden="true">★</span></p>
        <a href="#films" className="hero-button">Découvrir les films</a>
      </div>
      <div className="hero-art" role="img" aria-label="Un seau de pop-corn joyeux">
        <span className="hero-star hero-star-one" aria-hidden="true">★</span>
        <span className="hero-star hero-star-two" aria-hidden="true">✦</span>
        <span className="hero-star hero-star-three" aria-hidden="true">★</span>
        <span className="popcorn" aria-hidden="true">🍿</span>
      </div>
    </section>
  );
}

export default Hero;
