import React, { useContext, useEffect, useState } from "react";
import { Container, Col, Row, Card, Table } from "react-bootstrap";
import { TaskContext } from "./TaskContext";

export default function AdminDashboard() {
  const { tasks } = useContext(TaskContext);

  // ----- TASK COUNTS -----
  const pendingCount = tasks.filter((t) => t.status === "Pending").length;
  const progressCount = tasks.filter((t) => t.status === "Progress").length;
  const completedCount = tasks.filter((t) => t.status === "Complete").length;

  // ----- Today’s Pending List (Dynamic) -----
  const pendingTasks = tasks.filter((t) => t.status === "Pending");

  // ----- Total Developers -----
  const [totalDevelopers, setTotalDevelopers] = useState(0);

  useEffect(() => {
    fetch("http://localhost:3000/api/developer")
      .then((res) => res.json())
      .then((data) => setTotalDevelopers(data.length))
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <Container className="pb-5 mt-4">

        {/* ---------- STAT CARDS ----------- */}
        <Row className="mb-4 text-center" style={{ fontFamily: "DM Sans", fontWeight: "bold" }}>

          {/* Total Developers */}
          <Col md={4}>
            <Card className="shadow-lg m-4 border-danger border-3 rounded-4">
              <Card.Body className="text-danger">
                <Card.Title>Total Developers</Card.Title>
                <h2>{totalDevelopers}</h2>
              </Card.Body>
            </Card>
          </Col>

          {/* Progress Tasks */}
          <Col md={4}>
            <Card className="shadow-lg m-4 border-warning border-3 rounded-4 ">
              <Card.Body className="text-warning fw-bold">
                <Card.Title>Progress Tasks</Card.Title>
                <h2>{progressCount}</h2>
              </Card.Body>
            </Card>
          </Col>

          {/* Completed Tasks */}
          <Col md={4}>
            <Card className="shadow-lg m-4 border-success border-3 rounded-4">
              <Card.Body className="text-success fw-bold">
                <Card.Title>Completed Tasks</Card.Title>
                <h2>{completedCount}</h2>
              </Card.Body>
            </Card>
          </Col>

        </Row>

        <hr className="my-4" />

        {/* ---------- TODAY’S PENDING TASKS TABLE ----------- */}
        <h5 className="fw-bold mb-4 text-center">Today's Pending Tasks</h5>

        <Table striped bordered hover responsive>
          <thead className="table-secondary">
            <tr>
              <th>S.No</th>
              <th>Task Id</th>
              <th>Task</th>
              <th>Description</th>
              <th>Deadline</th>
              <th>Dev Id</th>
              <th>Dev Name</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {pendingTasks.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  No Pending Tasks Today
                </td>
              </tr>
            ) : (
              pendingTasks.map((task, index) => (
                <tr key={task._id}>
  <td>{index + 1}</td>
  <td>{task.taskId}</td>
  <td>{task.task}</td>
  <td>{task.description}</td>
  <td>{task.deadline}</td>
  <td>{task.devId}</td>
  <td>{task.devName}</td>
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
