import React, { useState, useContext, useEffect } from "react";
import { Container, Form, Row, Col, Button } from "react-bootstrap";
import { TaskContext } from "./TaskContext";

export default function AddTasks() {
  const [validated, setValidated] = useState(false);
  const { addTask } = useContext(TaskContext);

  // developer list
  const [developers, setDevelopers] = useState([]);

  // Task data
  const [formData, setFormData] = useState({
    id: "",
    task: "",
    description: "",
    devId: "",
    devName: "",
    deadline: "",
    status: "Pending",
  });

  // Generate automatic Task ID
  const generateTaskId = () => {
    return "TASK-" + Date.now();
  };

  // Load Task ID and Developers
  useEffect(() => {
    // Generate Task ID
    setFormData((prev) => ({ ...prev, id: generateTaskId() }));

    // Fetch developers from backend
    fetch("http://localhost:3000/api/developer")
      .then((res) => res.json())
      .then((data) => setDevelopers(data))
      .catch((err) => console.log(err));
  }, []);

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Form submit handler
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    // Add task
    addTask(formData);
    alert("Task Added Successfully!");

    // Reset form
    setFormData({
      id: generateTaskId(),
      task: "",
      description: "",
      devId: "",
      devName: "",
      deadline: "",
      status: "Pending",
    });
    setValidated(false);
  };

  return (
    <Container className="pb-5 mt-5">
      <h5 className="fw-bold mb-4 text-center">Add Tasks</h5>
      <hr className="my-4" />

      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Row className="mb-2">
          <Form.Group as={Col} md="12">
            <Form.Label>
              Task Id <span style={{ color: "red" }}>*</span>
            </Form.Label>
            <Form.Control type="text" name="id" required readOnly value={formData.id} />
          </Form.Group>

          <Form.Group as={Col} md="12">
            <Form.Label>
              Task Title <span style={{ color: "red" }}>*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Task Title"
              name="task"
              required
              value={formData.task}
              onChange={handleChange}
            />
          </Form.Group>
        </Row>

        <Row className="mb-3">

          {/*Task Description */}
          <Form.Group as={Col} md="12">
            <Form.Label>
              Title Description <span style={{ color: "red" }}>*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Title Description"
              name="description"
              required
              value={formData.description}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Deadline Field */}
          <Form.Group as={Col} md="12">
            <Form.Label>
              Deadline <span style={{ color: "red" }}>*</span>
            </Form.Label>
            <Form.Control
              type="date"
              name="deadline"
              required
              value={formData.deadline}
              onChange={handleChange}
            />
          </Form.Group>

          {/*Developer Dropdown */}
          <Form.Group as={Col} md="12">
            <Form.Label>
              Assign Developer <span style={{ color: "red" }}>*</span>
            </Form.Label>

            <Form.Select
              required
              name="devId"
              value={formData.devId}
              onChange={(e) => {
                const id = e.target.value;
                const selectedDev = developers.find((d) => d._id === id);

                setFormData((prev) => ({
                  ...prev,
                  devId: id,
                  devName: selectedDev?.fullname || "",
                }));
              }}
            >
              <option value="">Select Developer</option>

              {developers.map((dev) => (
                <option key={dev._id} value={dev._id}>
                  {dev.fullname}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Row>

        <Button type="submit">Add</Button>
      </Form>
    </Container>
  );
}
