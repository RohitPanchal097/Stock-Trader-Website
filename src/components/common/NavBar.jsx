import {
  Navbar,
  Nav,
  Container,
  Button as BootstrapButton,
} from "react-bootstrap";
import styles from "./NavBar.module.css";
import { NavLink } from "react-router";
import { useState, useEffect } from "react";
// import { BsGrid } from "react-icons/bs";
import { TfiMenu } from "react-icons/tfi";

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
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
      fixed="top"
    >
      <Container className={styles.container}>
        {/* Left Section: Logo */}
        <Navbar.Brand className={styles.logo} href="#">
          DilSeTrader
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          className={styles.customToggler}
        >
          <TfiMenu className={styles.toggleIcon} />
        </Navbar.Toggle>
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Center Section: Navigation Links */}
          <Nav className={`mx-auto ${styles.navLinks}`}>
            <Nav.Link as={NavLink} to="/" className={styles.navLink}>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about-us" className={styles.navLink}>
              About Us
            </Nav.Link>

            {/* Services Dropdown */}
            <div className={styles.menuItem}>
              <span className={styles.navLink}>Services</span>
              <div className={styles.submenu}>
                <NavLink
                  to="/services/premium-telegram-channel"
                  className={styles.submenuItem}
                >
                  Premium Channel
                </NavLink>
                <NavLink to="/services/mcx-commodity" className={styles.submenuItem}>
                  MCX Commodity
                </NavLink>
                <NavLink
                  to="/services/intraday-lakhpati-webinar"
                  className={styles.submenuItem}
                >
                  Intraday Lakhpati Webinar
                </NavLink>
              </div>
            </div>

            <Nav.Link as={NavLink} to="/research-reports" className={styles.navLink}>
              Research Reports
            </Nav.Link>
            <Nav.Link as={NavLink} to="/compliance" className={styles.navLink}>
              Compliance
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact-us" className={styles.navLink}>
              Contact Us
            </Nav.Link>

            {/* More Dropdown */}
            <div className={styles.menuItem}>
              <span className={styles.navLink}>More</span>
              <div className={styles.submenu}>
                <NavLink to="/more/disclaimer" className={styles.submenuItem}>
                  Disclaimer
                </NavLink>
                <NavLink to="/more/refund-policy" className={styles.submenuItem}>
                  Refund Policy
                </NavLink>
                <NavLink
                  to="/more/terms-and-conditions"
                  className={styles.submenuItem}
                >
                  Terms And Conditions
                </NavLink>
                <NavLink to="/more/privacy-policy" className={styles.submenuItem}>
                  Privacy Policy
                </NavLink>
                <NavLink
                  to="/more/customer-grievances"
                  className={styles.submenuItem}
                >
                  Customer Grievances
                </NavLink>
                <NavLink
                  to="/more/sebi-terms-and-conditions"
                  className={styles.submenuItem}
                >
                  Sebi Terms and Conditions
                </NavLink>
                <NavLink to="/more/pricing" className={styles.submenuItem}>
                  Pricing
                </NavLink>
                <NavLink to="/more/investor-charter" className={styles.submenuItem}>
                  Investor Charter
                </NavLink>
                <NavLink to="/more/complaint-board" className={styles.submenuItem}>
                  Complaint Board
                </NavLink>
              </div>
            </div>
          </Nav>
          {/* Right Section: Buttons */}
          <div className={styles.rightSection}>
            <BootstrapButton className={styles.tryFree} href="https://t.me/dilsetrader7" target="_blank" rel="noopener noreferrer">
              Join Telegram
            </BootstrapButton>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavScrollExample;
