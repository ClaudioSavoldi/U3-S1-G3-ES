import { Component } from "react";
import { Col, Container, Form, Row } from "react-bootstrap";
import SingleBook from "./SingleBook";

class BookList extends Component {
  state = {
    search: "",
  };

  handleSearch = (event) => {
    this.setState({ search: event.target.value });
  };

  render() {
    const filteredBooks = this.props.books.filter((book) => book.title.toLowerCase().includes(this.state.search.toLowerCase()));
    return (
      <Container>
        <Form.Control type="text" placeholder="Cerca un libro..." value={this.state.search} onChange={this.handleSearch} className="mb-3" />

        <Row className="g-3">
          {filteredBooks.map((book) => (
            <Col xs={12} sm={6} md={4} lg={3} key={book.asin}>
              <SingleBook book={book} />
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}
export default BookList;
