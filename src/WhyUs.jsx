
import "./WhyUs.css";

function WhyUs() {
  return (
    <section className="why-section">

      <h2>Pourquoi nous ?</h2>

      <div className="why-container">

        <div className="why-item">
          <div className="why-icon star">★</div>
          <p>Des films pour tous les âges</p>
        </div>

        <div className="why-item">
          <div className="why-icon heart">♥</div>
          <p>Une ambiance magique</p>
        </div>

        <div className="why-item">
          <div className="why-icon smile">☻</div>
          <p>Du bonheur garanti</p>
        </div>

      </div>

    </section>
  );
}

export default WhyUs;
