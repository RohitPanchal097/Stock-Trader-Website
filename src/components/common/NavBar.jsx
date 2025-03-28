
import { Navbar,Nav, Container,Button as BootstrapButton,NavDropdown } from "react-bootstrap";
import "./NavBar.css"
import { NavLink } from "react-router";

function NavScrollExample() {
  return (
    <Navbar expand="lg" className="navbar">
      <Container className="d-flex align-items-center">
        {/* Left Section: Logo */}
        <Navbar.Brand className="logo" href="#">
          DilSeTrader
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="custom-toggler" />
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Center Section: Navigation Links */}
          <Nav className="mx-auto nav-links">
            <Nav.Link href="#home" as={NavLink} to={"/home"} className="nav-links">
              Home
            </Nav.Link>
            <Nav.Link href="#home" as={NavLink} to={"/AboutUs"}  className="nav-links">
              About Us
            </Nav.Link>
            <NavDropdown title="Services" id="services-dropdown">
              <NavDropdown.Item href="" as={NavLink} to={"/premium-telegram-channel"}>Premium Channel</NavDropdown.Item>
              <NavDropdown.Item href="#investment">MCX Commodity</NavDropdown.Item>
              <NavDropdown.Item href="#investment">Intraday Lakhpati Webinar</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#home" className="nav-links">
              Research Reports
            </Nav.Link>
            <Nav.Link href="#compliance" className="nav-links">
              Compliance
            </Nav.Link>
            <Nav.Link href="#contact" className="nav-links">
              Contact Us
            </Nav.Link>
            <NavDropdown title="More" id="more-dropdown">
              <NavDropdown.Item href="#option1">Disclaimer</NavDropdown.Item>
              <NavDropdown.Item href="#option2">Pricing</NavDropdown.Item>
              <NavDropdown.Item href="#option2">Investor Chartor</NavDropdown.Item>
              <NavDropdown.Item href="#option2">Complaint Board</NavDropdown.Item>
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