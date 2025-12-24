import React, { useContext, useState } from "react";
import {
  Container,
  Table,
  Dropdown,
  Modal,
  Form,
  Button,
} from "react-bootstrap";
import { TaskContext } from "./TaskContext";

export default function AllTask() {
  const { tasks, updateTaskStatus, deleteTask, editTask } =
    useContext(TaskContext);

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleClick = (mongoId, status) => {
    updateTaskStatus(mongoId, status);
  };

  return (
    <>
      <Container className="pb-5 mt-5">
        <h5 className="fw-bold mb-4 text-center">All Tasks</h5>
        <hr className="my-4" />

        <Table striped bordered hover responsive>
          <thead className="table-secondary">
            <tr>
              <th>Task Id</th>
              <th>Tasks</th>
              <th>Deadline</th>
              <th>Dev Id</th>
              <th>Dev Name</th>
              <th>Status</th>
              <th>Change Status</th>
              <th>Edit/Delete</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task._id}>
                <td>{task._id}</td>
                <td>{task.task}</td>
                <td>{task.deadline}</td>
                <td>{task.devId}</td>
                <td>{task.devName}</td>

                <td
                  className={`fw-bold ${
                    task.status === "Pending"
                      ? "text-danger"
                      : task.status === "Progress"
                      ? "text-warning"
                      : "text-success"
                  }`}
                >
                  {task.status}
                </td>

                <td>
                  <Dropdown>
                    <Dropdown.Toggle variant="primary" id="dropdown-basic">
                      Select Status
                    </Dropdown.Toggle>

                    <Dropdown.Menu>
                      <Dropdown.Item
                        onClick={() => handleClick(task._id, "Pending")}
                        className="text-danger fw-bold"
                      >
                        Pending
                      </Dropdown.Item>

                      <Dropdown.Item
                        onClick={() => handleClick(task._id, "Progress")}
                        className="text-warning fw-bold"
                      >
                        Progress
                      </Dropdown.Item>

                      <Dropdown.Item
                        onClick={() => handleClick(task._id, "Complete")}
                        className="text-success fw-bold"
                      >
                        Complete
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </td>

                <td>
                  <span
                    className="text-primary fw-bold me-3"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setEditingTask(task);
                      setShowModal(true);
                    }}
                  >
                    Edit
                  </span>

                  <span
                    className="text-danger fw-bold"
                    style={{ cursor: "pointer" }}
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>

      {/* -------------------- Edit Modal -------------------- */}
      {editingTask && (
        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Task</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Form>
              <Form.Group>
                <Form.Label>Task Title</Form.Label>
                <Form.Control
                  type="text"
                  value={editingTask.task}
                  onChange={(e) =>
                    setEditingTask({ ...editingTask, task: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mt-2">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  type="text"
                  value={editingTask.description}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      description: e.target.value,
                    })
                  }
                />
              </Form.Group>

              <Form.Group className="mt-2">
                <Form.Label>Deadline</Form.Label>
                <Form.Control
                  type="date"
                  value={editingTask.deadline}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      deadline: e.target.value,
                    })
                  }
                />
              </Form.Group>
            </Form>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>

            <Button
              variant="primary"
              onClick={() => {
                editTask(editingTask._id, editingTask);
                setShowModal(false);
              }}
            >
              Save Changes
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  );
}
