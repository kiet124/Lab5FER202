import { Card } from 'react-bootstrap';

function NewCard({ item }) {
  return (
    <Card>
      <Card.Img src={item.image} />
      <Card.Body>
        <Card.Title>{item.title}</Card.Title>
        <Card.Text>{item.description}</Card.Text>
      </Card.Body>
    </Card>
  );
}
export default NewCard;
