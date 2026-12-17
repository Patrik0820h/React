import {NavLink, Routes, Route} from 'react-router-dom'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Lista from '../pages/lista.jsx';
import Urlap from '../pages/urlap.jsx';

export default function Main() {
    return (
        <main>
            <Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand>Vezerlo</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <NavLink to="/">Lista</NavLink>
                        <NavLink to="/urlap">Urlap</NavLink>
                    </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            <Routes>
                <Route path='/' element={<Lista />}></Route>
                <Route path='/urlap' element={<Urlap />}></Route>
            </Routes>
        </main>
    )
}