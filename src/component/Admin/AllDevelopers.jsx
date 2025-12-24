import React, { useEffect, useState } from "react";
import { Container, Table } from "react-bootstrap";
import axios from "axios";

export default function AllDevelopers() {
  const [developers, setDevelopers] = useState([]);

  // Fetch data from backend
  useEffect(() => {
    const fetchDevelopers = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/developer");
        setDevelopers(res.data);
      } catch (error) {
        console.error("Error fetching developers:", error);
      }
    };
    fetchDevelopers();
  }, []);

  return (
    <Container className="pb-5 mt-5">
      <h5 className="fw-bold mb-4 text-center">All Developers</h5>
      <hr className="my-4" />
      <Table striped bordered hover responsive>
        <thead className="table-secondary">
          <tr>
            <th>Dev Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Joining Date</th>
          </tr>
        </thead>
        <tbody>
          {developers.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">
                No Developers Found
              </td>
            </tr>
          ) : (
            developers.map((dev) => (
              <tr key={dev._id}>
                <td>{dev.developerId}</td>
                <td>{dev.fullname}</td>
                <td>{dev.email}</td>
                <td>{dev.phone}</td>
                <td>{dev.role}</td>
                <td>{new Date(dev.createdAt).toLocaleDateString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Container>
  );
}
