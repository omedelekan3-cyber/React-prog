
import "./Films.css";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";

function Films() {
  return (
    <Container className="films-section" id="films">

      <h2 className="films-title">Films populaires</h2>

      <div className="films-container">

        {/* The Lion King */}
        <Card className="film-card">
          <Card.Img
            variant="top"
            src="/images/lion.jpg"
            alt="Le Roi Lion"
          />
          <Card.Body>
            <Card.Title>Le Roi Lion</Card.Title>
          </Card.Body>
        </Card>

        {/* Kung Fu Panda */}
        <Card className="film-card">
          <Card.Img
            variant="top"
            src="/images/panda.jpg"
            alt="Kung Fu Panda"
          />
          <Card.Body>
            <Card.Title>Kung Fu Panda</Card.Title>
          </Card.Body>
        </Card>

        {/* The Snow Queen */}
        <Card className="film-card">
          <Card.Img
            variant="top"
            src="/images/queen.jpg"
            alt="La Reine des Neiges"
          />
          <Card.Body>
            <Card.Title>La Reine des Neiges</Card.Title>
          </Card.Body>
        </Card>

      </div>
    </Container>
  );
}

export default Films;
