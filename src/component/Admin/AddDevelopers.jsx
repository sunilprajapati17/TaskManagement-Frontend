import React, { useState, useEffect } from "react";
import { Container, Form, Row, Col, Button } from "react-bootstrap";
import axios from "axios";

export default function AddDevelopers() {
  const [validated, setValidated] = useState(false);
  const [developerId, setDeveloperId] = useState("");
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    role: "",
    password: "",
  });

  // Auto generate developer ID
  useEffect(() => {
    const uniqueId = "DEV" + Date.now();
    setDeveloperId(uniqueId);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    // 👉 Backend API call (POST)
    try {
      const response = await axios.post("http://localhost:3000/api/developer", {
        developerId,
        ...formData,
      });

      alert("✅ Developer Added Successfully!");
      console.log(response.data);

      // Reset form
      setFormData({ fullname: "", email: "", phone: "", role: "" });
      setDeveloperId("DEV" + Date.now());
      setValidated(false);
    } catch (error) {
      console.error("Error adding developer:", error);
      alert("Error adding developer");
    }
  };

  return (
    <Container className="pb-5 mt-5">
      <h5 className="fw-bold mb-4 text-center">Add Developers</h5>
      <hr className="my-4" />

      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Row className="mb-2">
          <Form.Group as={Col} md="12">
            <Form.Label>Developer Id</Form.Label>
            <Form.Control type="text" value={developerId} readOnly />
          </Form.Group>

          <Form.Group as={Col} md="12">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              required
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              placeholder="Enter Full Name"
            />
          </Form.Group>
        </Row>

        <Row className="mb-3">
          <Form.Group as={Col} md="12">
            <Form.Label>Email</Form.Label>
            <Form.Control
              required
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Email"
            />
          </Form.Group>

          <Form.Group>
  <Form.Label>Password</Form.Label>
  <Form.Control
    type="password"
    name="password"
    required
    value={formData.password}
    onChange={handleChange}
    placeholder="Enter Password"
  />
</Form.Group>

          <Form.Group as={Col} md="12">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              required
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter Phone"
            />
          </Form.Group>
          <Form.Group as={Col} md="12">
            <Form.Label>Role</Form.Label>
            <Form.Control
              required
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="Enter Role"
            />
          </Form.Group>
        </Row>

        <Button type="submit">Add</Button>
      </Form>
    </Container>
  );
}
