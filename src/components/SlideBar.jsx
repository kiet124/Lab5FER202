import { Carousel } from 'react-bootstrap';
import { slideImages } from '../data/slideImages';

function SlideBar() {
  return (
    <Carousel>
      {slideImages.map((s, i) => (
        <Carousel.Item key={i}>
          <img className="d-block w-100" src={s.image} alt="" />
          <Carousel.Caption>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
export default SlideBar;
