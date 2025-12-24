import React, { useContext } from "react";
import { Container, Row, Col, Card, Table } from "react-bootstrap";
import { TaskContext } from "../Admin/TaskContext";

export default function DeveloperDashboard() {
  const { tasks } = useContext(TaskContext);

  // Get logged-in developer from localStorage
  const developer = JSON.parse(localStorage.getItem("developer"));

  if (!developer) {
    return (
      <Container className="mt-5 text-center">
        <h3 className="text-danger">You are not logged in!</h3>
      </Container>
    );
  }

  // Filter only tasks assigned to this developer
  const myTasks = tasks.filter((t) => t.devId === developer._id);

  // Count tasks
  const pending = myTasks.filter((t) => t.status === "Pending").length;
  const progress = myTasks.filter((t) => t.status === "Progress").length;
  const completed = myTasks.filter((t) => t.status === "Complete").length;

  // Today’s pending tasks
  const todayPendingTasks = myTasks.filter(
    (t) => t.status === "Pending"
  );

  return (
    <>
      <Container className="pb-5">
        <h3 className="fw-bold text-center mb-3">
          Welcome, {developer.fullname} 👋
        </h3>

        {/* ---------- STAT CARDS ----------- */}
        <Row className="mb-4 text-center" style={{ fontFamily: "DM Sans", fontWeight: "bold" }}>
          {/* Pending */}
          <Col md={4}>
            <Card className="shadow-lg m-4 border-danger border-3 rounded-4">
              <Card.Body className="text-danger">
                <Card.Title>Pending Tasks</Card.Title>
                <h2>{pending}</h2>
              </Card.Body>
            </Card>
          </Col>

          {/* Progress */}
          <Col md={4}>
            <Card className="shadow-lg m-4 border-warning border-3 rounded-4">
              <Card.Body className="text-warning">
                <Card.Title>Progress Tasks</Card.Title>
                <h2>{progress}</h2>
              </Card.Body>
            </Card>
          </Col>

          {/* Completed */}
          <Col md={4}>
            <Card className="shadow-lg m-4 border-success border-3 rounded-4">
              <Card.Body className="text-success">
                <Card.Title>Completed Tasks</Card.Title>
                <h2>{completed}</h2>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <hr className="my-4" />

        {/* ---------- TASK TABLE ----------- */}
        <h5 className="fw-bold mb-4 text-center">Your Pending Tasks Today</h5>

        <Table striped bordered hover responsive>
          <thead className="table-secondary">
            <tr>
              <th>S.No</th>
              <th>Task Id</th>
              <th>Task</th>
              <th>Description</th>
              <th>Deadline</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {todayPendingTasks.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No Pending Tasks Today
                </td>
              </tr>
            ) : (
              todayPendingTasks.map((task, index) => (
                <tr key={task._id}>
                  <td>{index + 1}</td>
                  <td>{task.taskId}</td>
                  <td>{task.task}</td>
                  <td>{task.description}</td>
                  <td>{task.deadline}</td>
                  <td className="text-danger fw-bold">{task.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>

      </Container>
    </>
  );
}
