import React, { useEffect, useState } from "react";
import { Container, Table } from "react-bootstrap";

export default function Completed() {
  const [tasks, setTasks] = useState([]);

  // Logged-in developer
  const developer = JSON.parse(localStorage.getItem("developer"));

  // Fetch only completed tasks of this developer
  useEffect(() => {
    fetch("http://localhost:3000/api/task")
      .then((res) => res.json())
      .then((data) => {
        const myCompletedTasks = data.filter(
          (task) =>
            task.devId === developer._id &&
            (task.status === "Complete" || task.status === "complete")
        );

        setTasks(myCompletedTasks);
      });
  }, []);

  return (
    <>
      <Container className="pb-5 mt-5">
        <h5 className="fw-bold mb-4 text-center">Today's Completed Tasks</h5>
        <hr className="my-4" />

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
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No Completed Tasks
                </td>
              </tr>
            ) : (
              tasks.map((task, index) => (
                <tr key={task._id}>
                  <td>{index + 1}</td>
                  <td>{task.id || task._id}</td>
                  <td>{task.task}</td>
                  <td>{task.description}</td>
                  <td>{task.deadline}</td>
                  <td className="text-success fw-bold">{task.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </Container>
    </>
  );
}
