import React from "react";
import { Offcanvas, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function AdminSidebar({ show, handleClose }) {
  return (
    <div>
      <Offcanvas show={show} onHide={handleClose}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Offcanvas</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
         
          
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
}
