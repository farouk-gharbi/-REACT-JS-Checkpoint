import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import './App.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';

function App() {
  return (
    <>
    <div className="App">
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">Link</Nav.Link>
            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
    <h1> mostCars for sale</h1>
    <div id='cards'>
    <Card style={{ width: '18rem' }}>
    <Card.Img variant="top" src="https://img.tipcars.com/fotky_velke/37870008_6/1755605821/E/porsche-911-gt3-rs-weissach-clubsport.jpg" />
    <Card.Body>
        <Card.Title>Porsche</Card.Title>
        <Card.Text>
            Porsche 911 GT3 RS*WEISSACH*CLUBSPORT*LIFT*PCCB*CARBON
        </Card.Text>
        <Button variant="primary">buy</Button>
    </Card.Body>
    </Card>

    <Card style={{ width: '18rem' }}>
    <Card.Img variant="top" src="https://wieck-nissanao-production.s3.amazonaws.com/photos/6267dc78e677e3716f62d044764987740cfbd41f/preview-928x522.jpg" />
    <Card.Body>
        <Card.Title>Nissan</Card.Title>
        <Card.Text>
            2020 Nissan GT-R NISMO strengthens grip on speed
        </Card.Text>
        <Button variant="primary">buy</Button>
    </Card.Body>
    </Card>

    <Card style={{ width: '18rem' }}>
    <Card.Img variant="top" src="https://www.bmw.ca/content/dam/bmw/common/all-models/m-series/m8-coupe/2022/onepager/bmw-m8-coupe-onepager-sp-desktop.jpg" />
    <Card.Body>
        <Card.Title>BMW</Card.Title>
        <Card.Text>
            2022 BMW M8 Competition Coupe
        </Card.Text>
        <Button variant="primary">buy</Button>
    </Card.Body>
    </Card>
    </div>
    <div id='form'>
      <Form>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Email
        </Form.Label>
        <Col sm="10">
          <Form.Control plaintext readOnly defaultValue="email@example.com" />
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3" controlId="formPlaintextPassword">
        <Form.Label column sm="2">
          Password
        </Form.Label>
        <Col sm="10">
          <Form.Control type="password" placeholder="Password" />
        </Col>
      </Form.Group>
    </Form>
    </div>
    </>
  );
}

export default App;
