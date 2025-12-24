import React, { useEffect, useState } from "react";
import { Container, Table, Dropdown } from "react-bootstrap";

export default function Panding() {
  const [tasks, setTasks] = useState([]);

  // Logged-in Developer
  const developer = JSON.parse(localStorage.getItem("developer"));

  // FETCH tasks from backend
  useEffect(() => {
    fetch("http://localhost:3000/api/task")
      .then((res) => res.json())
      .then((data) => {
        const myPendingTasks = data.filter(
          (task) =>
            task.devId === developer._id &&
            (task.status === "Pending" || task.status === "pending")
        );

        setTasks(myPendingTasks);
      });
  }, []);

  // UPDATE STATUS from developer side
  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:3000/api/task/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    // update UI without reload
    setTasks((prev) =>
      prev.map((t) => (t._id === id ? { ...t, status } : t))
    );
  };

  return (
    <>
      <Container className="pb-5 mt-5">
        <h5 className="fw-bold mb-4 text-center">Today's Pending Tasks</h5>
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
              <th>Change Status</th>
            </tr>
          </thead>

          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-muted">
                  No Pending Tasks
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

                  <td className="text-danger fw-bold">{task.status}</td>

                  <td>
                    <Dropdown>
                      <Dropdown.Toggle variant="primary" id="dropdown-basic">
                        Change Status
                      </Dropdown.Toggle>

                      <Dropdown.Menu>
                        <Dropdown.Item
                          onClick={() => updateStatus(task._id, "Progress")}
                        >
                          Move to Progress
                        </Dropdown.Item>

                        <Dropdown.Item
                          onClick={() => updateStatus(task._id, "Complete")}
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
