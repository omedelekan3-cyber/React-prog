import "./Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonial-section" aria-labelledby="testimonial-title">
      <img
        className="testimonial-child"
        src="/images/happy-child.jpg"
        alt="Un jeune spectateur ravi"
      />
      <div className="testimonial-content">
        <h2 id="testimonial-title">Ce qu’en pensent nos petits spectateurs</h2>
        <figure className="testimonial-quote">
          <blockquote>« J’ai adoré le film ! »</blockquote>
          <figcaption>— Lucas, 6 ans</figcaption>
          <span className="testimonial-stars" aria-label="5 étoiles">
            ★★★★★
          </span>
        </figure>
      </div>
    </section>
  );
}

export default Testimonials;
