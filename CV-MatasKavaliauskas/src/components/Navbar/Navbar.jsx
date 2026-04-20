import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./Navbar.css";
import { Link } from "react-router-dom";

function PagesNav() {
  return (
    <Navbar expand="lg" className="nav-body">
      <Container>
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <Nav.Link className="homenav" as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link className="aboutnav" as={Link} to="/about">
              About
            </Nav.Link>
            <Nav.Link className="contactsnav" as={Link} to="/contacts">
              Contacts
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default PagesNav;
