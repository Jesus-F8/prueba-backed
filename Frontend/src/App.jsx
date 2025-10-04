import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Navbar,
  Nav,
  Alert,
  Badge,
} from "react-bootstrap";
import "./App.css";
import { getPrimerUsuario } from "./servicios/usuarios";

function App() {
  const tituloPorDefecto = "🚀 React + Vite + Bootstrap";

  const [count, setCount] = useState(0);
  const [showAlert, setShowAlert] = useState(true);
  const [title, setTitle] = useState(tituloPorDefecto);

  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">
            <strong>React + Vite + Bootstrap</strong>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Inicio</Nav.Link>
              <Nav.Link href="#features">Características</Nav.Link>
              <Nav.Link href="#about">Acerca de</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container className="mt-4">
        {/* Alert */}
        {showAlert && (
          <Alert
            variant="success"
            dismissible
            onClose={() => setShowAlert(false)}
          >
            <Alert.Heading>¡Bienvenido!</Alert.Heading>
            Tu aplicación React con Vite y Bootstrap está funcionando
            correctamente.
          </Alert>
        )}

        {/* Hero Section */}
        <Row className="mb-4">
          <Col>
            <Card className="text-center">
              <Card.Body>
                <Card.Title as="h1">{title}</Card.Title>
                <Card.Text>
                  Una aplicación moderna construida con las mejores tecnologías
                  del frontend.
                </Card.Text>
                <Badge bg="primary" className="me-2">
                  React 18
                </Badge>
                <Badge bg="success" className="me-2">
                  Vite
                </Badge>
                <Badge bg="info">Bootstrap 5</Badge>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Features Grid */}
        <Row className="mb-4">
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>⚡ Vite</Card.Title>
                <Card.Text>
                  Herramienta de construcción ultra rápida para el desarrollo
                  moderno.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>⚛️ React</Card.Title>
                <Card.Text>
                  Biblioteca de JavaScript para construir interfaces de usuario.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>🎨 Bootstrap</Card.Title>
                <Card.Text>
                  Framework CSS para desarrollar sitios web responsivos.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Interactive Section */}
        <Row>
          <Col>
            <Card>
              <Card.Header>
                <h3>Contador Interactivo</h3>
              </Card.Header>
              <Card.Body>
                <p className="lead">
                  Contador actual:{" "}
                  <Badge bg="secondary" className="fs-6">
                    {count}
                  </Badge>
                </p>
                <div className="d-grid gap-2 d-md-block">
                  <Button
                    variant="primary"
                    onClick={() => {
                      const nombre = getPrimerUsuario();
                      setTitle(nombre);
                    }}
                    className="me-2"
                  >
                    Incrementar
                  </Button>
                  <Button
                    variant="outline-secondary"
                    onClick={() => {
                      setCount(count - 1);
                      setTitle(tituloPorDefecto);
                    }}
                    className="me-2"
                  >
                    Decrementar
                  </Button>
                  <Button variant="outline-danger" onClick={() => setCount(0)}>
                    Resetear
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default App;
