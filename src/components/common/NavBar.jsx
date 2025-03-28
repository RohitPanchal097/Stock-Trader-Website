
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
            <Nav.Link href="#home" as={NavLink} to={"/"} className="nav-links">
              Home
            </Nav.Link>
            <Nav.Link href="#home" as={NavLink} to={"/about-us"}  className="nav-links">
              About Us
            </Nav.Link>
            <NavDropdown title="Services" id="services-dropdown">
              <NavDropdown.Item as={NavLink} to={"/services/premium-telegram-channel"}>Premium Channel</NavDropdown.Item>
              <NavDropdown.Item  as={NavLink} to={"/services/mcx-commodity"}>MCX Commodity</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to={"/services/intraday-lakhpati-webinar"}>Intraday Lakhpati Webinar</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={NavLink} to={"/research-reports"}className="nav-links">
              Research Reports
            </Nav.Link>
            <Nav.Link as={NavLink} to={"/compliance"} className="nav-links">
              Compliance
            </Nav.Link>
            <Nav.Link as={NavLink} to={"/contact-us"} className="nav-links">
              Contact Us
            </Nav.Link>
            <NavDropdown title="More" id="more-dropdown">
              <NavDropdown.Item  as={NavLink} to={"/more/disclaimer"}>Disclaimer</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to={"/more/refund-policy"}>Refund Policy</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to={"/more/terms-and-conditions"}>Terms And Conditions</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to={"/more/privacy-policy"}>Privacy Policy</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to={"/more/customer-grievances"}>Customer Grievances</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to={"/more/sebi-terms-and-conditions"}>Sebi Terms and Conditions</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to={"/more/pricing"}>Pricing</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to={"/more/investor-charter"}>Investor Chartor</NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to={"/more/complaint-board"}>Complaint Board</NavDropdown.Item>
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