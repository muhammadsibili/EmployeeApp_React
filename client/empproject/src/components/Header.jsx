import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {Link} from 'react-router-dom'

function Header () {
  return (
     <Navbar bg="primary" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="/">Employee Table Using the React</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Link to={'add'}className='btn btn-primary '>Add employee</Link>
          </Nav>
        </Container>
      </Navbar>
  )
}

export default Header