import { useReducer } from 'react';
import { Form, Button, Container } from 'react-bootstrap';
import { contactReducer, initialState } from '../reducers/contactReducer';
import { isEmpty } from '../utils/validate';

function Contact() {
  const [state, dispatch] = useReducer(contactReducer, initialState);

  const submit = e => {
    e.preventDefault();
    if (!isEmpty(state.name) && !isEmpty(state.email)) {
      dispatch({ type: 'SUBMIT' });
    }
  };

  return (
    <Container>
      <Form onSubmit={submit}>
        <Form.Control
          placeholder="Name"
          onChange={e =>
            dispatch({ type: 'SET_FIELD', field: 'name', value: e.target.value })
          }
        />
        <Form.Control
          className="mt-2"
          placeholder="Email"
          onChange={e =>
            dispatch({ type: 'SET_FIELD', field: 'email', value: e.target.value })
          }
        />
        <Button className="mt-3" type="submit">Submit</Button>
      </Form>

      {state.submitted && <p className="text-success mt-3">
        Submit successfully!
      </p>}
    </Container>
  );
}
export default Contact;
