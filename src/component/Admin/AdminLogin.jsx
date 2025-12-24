import React, { useState } from "react";
import NavMenu from "../Pages/NavMenu";
import {Container, Row, Col, Card, Button, Form, Alert,} from "react-bootstrap";
import "../../componentcss/AdminLogin.css";
import { useNavigate } from "react-router-dom";
import animationLogin from "../../assets/Login.json";
import Lottie from "react-lottie";

export default function AdminLogin() {
  const [validated, setValidated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); //  navigation hook

  const defaultOptions = {
    loop: true, // Set to true for looping animation
    autoplay: true, // Set to true for automatic playback
    animationData: animationLogin, // Your imported Lottie JSON data
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice", // Adjust as needed
    },
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // ye line hamesha chalni chahiye to hi swich hoga page login karne par
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.stopPropagation();
    }

    if (username === "admin" && password === "1234") {
      setMessage("Login Successful!");
      //Dashboard par redirect
      setTimeout(() => {
        navigate("/admindashboard");
      });
    } else {
      setMessage("Invalid Username or Password!");
    }

    setValidated(true);
  };

  return (
    <>
      <NavMenu />
      <Container style={{ marginTop: "30px" }}>
        <Row className="align-items-center">
          <Col md={5} className="d-none d-md-block">
            <div>
              <Lottie
                options={defaultOptions}
                height={350} // Set desired height
                width={350} // Set desired width
              />
            </div>
          </Col>
          <Col md={7}>
            <Card className="card1">
              <Card.Body>
                <h1
                  style={{
                    textAlign: "center",
                    fontFamily: "Dm Sans",
                    fontWeight: "bold",
                  }}>
                  Admin Login
                </h1>
                {message && (
                  <Alert
                    variant={
                      message.includes("Successful") ? "success" : "danger"
                    }>
                    {message}
                  </Alert>
                )}
                <Form noValidate validated={validated} onSubmit={handleSubmit}>
                  <Row className="mb-3">
                    <Form.Group as={Col} md="12" controlId="validationCustom01">
                      <Form.Label
                        style={{ fontFamily: "DM Sans", fontWeight: "bold" }}>
                        Username
                      </Form.Label>
                      <Form.Control
                        required
                        type="text"
                        placeholder="Username"
                        style={{ fontFamily: "DM Sans" }}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                    </Form.Group>
                  </Row>
                  <Row className="mb-3">
                    <Form.Group as={Col} md="12" controlId="validationCustom01">
                      <Form.Label
                        style={{ fontFamily: "DM Sans", fontWeight: "bold" }}>
                        Password
                      </Form.Label>
                      <Form.Control
                        required
                        type="password"
                        placeholder="Password"
                        style={{ fontFamily: "DM Sans" }}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                    </Form.Group>
                  </Row>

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
