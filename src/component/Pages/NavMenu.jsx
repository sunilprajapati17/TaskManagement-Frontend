import React from 'react'
import { Container, Nav, Navbar, Form, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import "../../componentcss/NavMenu.css"

export default function NavMenu() {
  return (
    <>
    <Navbar
        expand="lg"
        className="bg-primary text-white"
        data-bs-theme="dark"
      >
        <Container fluid>
          <Link to="/" style={{ textDecoration: "none" }}>
            <Navbar.Brand style={{ fontFamily: "DM Sans", fontWeight: "bold" }}>
              Task Management System
            </Navbar.Brand>
          </Link>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            ></Nav>
            <Form className="d-flex">
              <Link to="/adminlogin">
                <Button size="sm" variant="outline-light" className="btn1 rounded-4">
                  Admin Login
                </Button>
              </Link>

              <Link to="/developerlogin">
                <Button size="sm" variant="outline-light" className="btn1 rounded-4">
                  Developer Login
                </Button>
              </Link>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  )
}
