import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Navbar,Nav, Container,Button as BootstrapButton,NavDropdown } from "react-bootstrap";
import "./NavBar.css"

function NavScrollExample() {
  return (
    <Navbar expand="lg" className="navbar">
      <Container className="d-flex align-items-center">
        {/* Left Section: Logo */}
        <Navbar.Brand className="logo" href="#">
          DilSeTrader
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Center Section: Navigation Links */}
          <Nav className="mx-auto nav-links">
            <Nav.Link href="#home" className="nav-links">
              Home
            </Nav.Link>
            <NavDropdown title="About Us" className="nav-links" id="about-dropdown">
              <NavDropdown.Item href="#our-team">Our Team</NavDropdown.Item>
              <NavDropdown.Item href="#our-vision">Our Vision</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Services" id="services-dropdown">
              <NavDropdown.Item href="#trading">Trading</NavDropdown.Item>
              <NavDropdown.Item href="#investment">Investment</NavDropdown.Item>
            </NavDropdown>
            <NavDropdown title="Research Reports" id="research-dropdown">
              <NavDropdown.Item href="#finance">Finance</NavDropdown.Item>
              <NavDropdown.Item href="#market">Market</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#compliance" className="nav-links">
              Compliance
            </Nav.Link>
            <Nav.Link href="#contact" className="nav-links">
              Contact Us
            </Nav.Link>
            <NavDropdown title="More" id="more-dropdown">
              <NavDropdown.Item href="#option1">Option 1</NavDropdown.Item>
              <NavDropdown.Item href="#option2">Option 2</NavDropdown.Item>
            </NavDropdown>
          </Nav>
          {/* Right Section: Buttons */}
          <div className="right-section d-flex align-items-center">
            <div className="flag me-2">
              {/* Insert flag content or an image/icon as needed */}
            </div>
            <BootstrapButton className="try-free">Join Telegram</BootstrapButton>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
export default NavScrollExample;