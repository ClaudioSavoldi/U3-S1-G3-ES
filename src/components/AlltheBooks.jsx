import { Card, Col, Container, Row } from "react-bootstrap";
import fantasy from "../data/fantasy.json";

const AllTheBooks = () => {
  return (
    <Container className="mt-4">
      <Row className="g-2">
        {fantasy.map((book) => {
          return (
            <Col xs={12} md={4} xl={3} key={book.asin}>
              <Card className="book-cover d-flex transparent-card flex-column">
                <Card.Img variant="top" src={book.img} />
                <Card.Body>
                  <Card.Title>{book.title}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </Container>
  );
};

export default AllTheBooks;
