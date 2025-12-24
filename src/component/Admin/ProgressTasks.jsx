import React, { useContext } from "react";
import { Container, Table } from "react-bootstrap";
import { TaskContext } from "./TaskContext";

export default function ProgressTasks() {
  const { tasks } = useContext(TaskContext);

  // Filter tasks that are in Progress
  const progressTasks = tasks.filter(
    (task) => task.status === "Progress"
  );

  return (
    <>
      <Container className="pb-5 mt-5">
        <h5 className="fw-bold mb-4 text-center">Progress Tasks</h5>
        <hr className="my-4" />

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
            {progressTasks.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  No tasks in progress
                </td>
              </tr>
            ) : (
              progressTasks.map((task, index) => (
                <tr key={task._id}>
                  <td>{index + 1}</td>
                  <td>{task.taskId}</td> 
                  <td>{task.task}</td>
                  <td>{task.description}</td>
                  <td>{task.deadline}</td>
                  <td>{task.devId}</td>
                  <td>{task.devName}</td>
                  <td className="text-warning fw-bold">{task.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </Container>
    </>
  );
}
