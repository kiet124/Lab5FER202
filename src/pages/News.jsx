import { Container, Row, Col } from 'react-bootstrap';
import { newsList } from '../data/newsList';
import NewCard from '../components/NewCard';

function News() {
  return (
    <Container>
      <h2 className="my-3 text-danger">News Category</h2>
      <Row>
        {newsList.map(n => (
          <Col md={3} key={n.id}>
            <NewCard item={n} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
export default News;
