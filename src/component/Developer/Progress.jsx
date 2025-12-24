import React, { useEffect, useState } from "react";
import { Container, Table, Dropdown } from "react-bootstrap";

export default function Progress() {
  const [tasks, setTasks] = useState([]);

  // Logged-in Developer
  const developer = JSON.parse(localStorage.getItem("developer"));

  // FETCH developer's progress tasks
  useEffect(() => {
    fetch("http://localhost:3000/api/task")
      .then((res) => res.json())
      .then((data) => {
        const myProgressTasks = data.filter(
          (task) =>
            task.devId === developer._id &&
            (task.status === "Progress" || task.status === "progress")
        );

        setTasks(myProgressTasks);
      });
  }, []);

  // UPDATE STATUS → move to completed
  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:3000/api/task/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    setTasks((prev) =>
      prev.map((t) => (t._id === id ? { ...t, status } : t))
    );
  };

  return (
    <>
      <Container className="pb-5 mt-5">
        <h5 className="fw-bold mb-4 text-center">Today's Progress Tasks</h5>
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
              <th>Change</th>
            </tr>
          </thead>

          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-muted">
                  No Progress Tasks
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
                  <td className="text-warning fw-bold">{task.status}</td>

                  <td>
                    <Dropdown>
                      <Dropdown.Toggle variant="primary" id="dropdown-basic">
                        Change Status
                      </Dropdown.Toggle>

                      <Dropdown.Menu>
                        <Dropdown.Item
                          onClick={() =>
                            updateStatus(task._id, "Complete")
                          }
                          className="text-success fw-bold"
                        >
                          Mark Completed
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </Container>
    </>
  );
}
