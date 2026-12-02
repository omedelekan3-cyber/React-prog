
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img
          src="/images/cinema.jpg"
          alt="Cinéma avec des sièges rouges"
        />
      </div>

      <div className="about-content">
        <h2>À propos</h2>

        <p>
          CinéKids est un cinéma pensé
          <br />
          pour les enfants, avec des films
          <br />
          magiques et des moments inoubliables !
        </p>
      </div>
    </section>
  );
}

export default About;
