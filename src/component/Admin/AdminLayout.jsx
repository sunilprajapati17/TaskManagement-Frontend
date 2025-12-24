import { useState } from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import '../../componentcss/AdminLayout.css'

export default function AdminLayout() {
    const [show, setShow] = useState(true);
    const navigate = useNavigate();


    const handleLogout = () => {
        localStorage.removeItem('admintoken')
        navigate('/'); // ye logout karne par direct home page par ridirect ho gaa
    };


    return (
        <>
            <div className={`admin-layout ${show ? "sidebar-open" : ""}`}>
                <Navbar fixed="top" className="px-5 bg-primary text-white">
                    <Button variant="outline-light"onClick={() => setShow(!show)} className="me-2">☰</Button>
                    <Navbar.Brand style={{ fontWeight: 'bold',fontFamily: 'DM Sans' }} className='text-white'>Admin Dashboard</Navbar.Brand>
                    {/* <Button className='ms-auto' variant='outline-light'>
                        Home
                    </Button> */}
                </Navbar>

                <div className={`sidebar ${show ? "show" : ""}`}>
                    <Nav className="flex-column p-4 mt-3">
                        <Nav.Link as={Link} to="/admindashboard" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Dashboard
                        </Nav.Link>
                        <Nav.Link as={Link} to="/admindashboard/admin-pending-task" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Pending Tasks
                        </Nav.Link>
                        <Nav.Link as={Link} to="/admindashboard/admin-progress-task" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Progress Tasks
                        </Nav.Link>
                        <Nav.Link as={Link} to="/admindashboard/admin-completed-task" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Completed Tasks
                        </Nav.Link>
                        <Nav.Link as={Link} to="/admindashboard/admin-add-developers" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Add Developers
                        </Nav.Link>
                        <Nav.Link as={Link} to="/admindashboard/admin-All-developers" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            All Developers
                        </Nav.Link>
                        <Nav.Link as={Link} to="/admindashboard/admin-Add-tasks" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Add Tasks
                        </Nav.Link>
                        <Nav.Link as={Link} to="/admindashboard/admin-All-tasks" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            All Tasks
                        </Nav.Link>
                        <Nav.Link onClick={() => { setShow(false); handleLogout(); }} style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Logout
                        </Nav.Link>
                    </Nav>
                </div>

                <main className="main-content">
                    <Container style={{ marginTop: "100px" }}>
                        <Outlet />
                    </Container>
                </main>
            </div>
        </>
    );
}

"explean full code for hinglish"