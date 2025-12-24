import React from "react";
import { Container } from "react-bootstrap";

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-3 mt-auto fixed-bottom">
      <Container className="text-center">
        <p className="mb-1">© {new Date().getFullYear()} Task Management System By Sunil</p>
        {/* <small>Version: 1.0.0</small> */}
      </Container>
    </footer>
  );
}