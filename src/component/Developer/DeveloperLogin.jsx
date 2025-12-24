import NavMenu from "../Pages/NavMenu";
import { useState } from "react";
import { Container, Row, Col, Card, Button, Form, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import animationLogin from "../../assets/Login.json";
import Lottie from "react-lottie";

export default function DeveloperLogin() {
  const [validated, setValidated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationLogin,
    rendererSettings: { preserveAspectRatio: "xMidYMid slice" },
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/developer/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Login Failed!");
        return;
      }

      setMessage("Login Successful!");

      // 🟢 SAVE LOGGED IN DEVELOPER DETAILS IN LOCAL STORAGE
      localStorage.setItem("developer", JSON.stringify(data.developer));

      // Redirect
      setTimeout(() => {
        navigate("/developerdashboard");
      }, 800);
    } catch (err) {
      console.log(err);
      setMessage("Something went wrong!");
    }

    setValidated(true);
  };

  return (
    <>
      <NavMenu />
      <Container style={{ marginTop: "30px" }}>
        <Row className="align-items-center">
          <Col md={5} className="d-none d-md-block">
            <Lottie options={defaultOptions} height={350} width={350} />
          </Col>

          <Col md={7}>
            <Card className="card1">
              <Card.Body>
                <h1 className="text-center fw-bold">Developer Login</h1>

                {message && (
                  <Alert variant={message.includes("Successful") ? "success" : "danger"}>
                    {message}
                  </Alert>
                )}

                <Form noValidate validated={validated} onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      required
                      type="email"
                      placeholder="Enter Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      required
                      type="password"
                      placeholder="Enter Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </Form.Group>

                  <Button className="btn-grad mx-auto d-block" type="submit">
                    Login
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}
