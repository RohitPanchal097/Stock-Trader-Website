import {
  Navbar,
  Nav,
  Container,
  Button as BootstrapButton,
} from "react-bootstrap";
import "./NavBar.css";
import { NavLink } from "react-router";
import { useState, useEffect } from "react";

function NavScrollExample() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  return (
    <Navbar
      expand="lg"
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      fixed="top"
    >
      <Container className="h-20">
        {/* Left Section: Logo */}
        <Navbar.Brand className="logo" href="#">
          DilSeTrader
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          className="custom-toggler"
        />
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Center Section: Navigation Links */}
          <Nav className="mx-auto nav-links">
            <Nav.Link as={NavLink} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about-us">
              About Us
            </Nav.Link>

            {/* Services Dropdown */}
            <div className="menu-item">
              <span className="nav-link">Services</span>
              <div className="submenu">
                <NavLink
                  to="/services/premium-telegram-channel"
                  className="submenu-item"
                >
                  Premium Channel
                </NavLink>
                <NavLink to="/services/mcx-commodity" className="submenu-item">
                  MCX Commodity
                </NavLink>
                <NavLink
                  to="/services/intraday-lakhpati-webinar"
                  className="submenu-item"
                >
                  Intraday Lakhpati Webinar
                </NavLink>
              </div>
            </div>

            <Nav.Link as={NavLink} to="/research-reports">
              Research Reports
            </Nav.Link>
            <Nav.Link as={NavLink} to="/compliance">
              Compliance
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact-us">
              Contact Us
            </Nav.Link>

            {/* More Dropdown */}
            <div className="menu-item">
              <span className="nav-link">More</span>
              <div className="submenu">
                <NavLink to="/more/disclaimer" className="submenu-item">
                  Disclaimer
                </NavLink>
                <NavLink to="/more/refund-policy" className="submenu-item">
                  Refund Policy
                </NavLink>
                <NavLink
                  to="/more/terms-and-conditions"
                  className="submenu-item"
                >
                  Terms And Conditions
                </NavLink>
                <NavLink to="/more/privacy-policy" className="submenu-item">
                  Privacy Policy
                </NavLink>
                <NavLink
                  to="/more/customer-grievances"
                  className="submenu-item"
                >
                  Customer Grievances
                </NavLink>
                <NavLink
                  to="/more/sebi-terms-and-conditions"
                  className="submenu-item"
                >
                  Sebi Terms and Conditions
                </NavLink>
                <NavLink to="/more/pricing" className="submenu-item">
                  Pricing
                </NavLink>
                <NavLink to="/more/investor-charter" className="submenu-item">
                  Investor Charter
                </NavLink>
                <NavLink to="/more/complaint-board" className="submenu-item">
                  Complaint Board
                </NavLink>
              </div>
            </div>
          </Nav>
          {/* Right Section: Buttons */}
          <div className="right-section">
            <BootstrapButton className="try-free" href= "https://t.me/dilsetrader7" target="_blank" rel="noopener noreferrer">
              Join Telegram
            </BootstrapButton>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavScrollExample;
