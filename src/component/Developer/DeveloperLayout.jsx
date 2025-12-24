import { useState } from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import "../../componentcss/DeveloperLayout.css"
export default function DeveloperLayout() {
    const [show, setShow] = useState(true);
    const navigate = useNavigate();


    const handleLogout = () => {
        localStorage.removeItem('developertoken')
        navigate('/'); // ye logout karne par direct home page par ridirect ho gaa
    };


    return (
        <>
            <div className={`developer-layout ${show ? "sidebar-open" : ""}`}>
                <Navbar fixed="top" className="px-5 bg-primary text-white">
                    <Button variant="outline-light"onClick={() => setShow(!show)} className="me-2">☰</Button>
                    <Navbar.Brand style={{ fontWeight: 'bold',fontFamily: 'DM Sans' }} className='text-white'>Developer Dashboard</Navbar.Brand>
                    {/* <Button className='ms-auto' variant='outline-light'>
                        Home
                    </Button> */}
                </Navbar>
    
                <div className={`sidebar ${show ? "show" : ""}`}>
                    <Nav className="flex-column p-4 mt-3">
                        <Nav.Link as={Link} to="/developerdashboard" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Dashboard
                        </Nav.Link>
                        <Nav.Link as={Link} to="/developerdashboard/developer-pending-task" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Pending Tasks
                        </Nav.Link>
                        <Nav.Link as={Link} to="/developerdashboard/developer-progress-task" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Progress Tasks
                        </Nav.Link>
                        <Nav.Link as={Link} to="/developerdashboard/developer-completed-task" style={{ fontFamily: 'DM Sans', color: '#000' }}>
                            Completed Tasks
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
