import {
  Navbar,
  Nav,
  Container,
  Button as BootstrapButton,
} from "react-bootstrap";
import styles from "./NavBar.module.css";
import { NavLink } from "react-router";
import { useState, useEffect } from "react";
import { TfiMenu } from "react-icons/tfi";
import { FaChevronDown } from "react-icons/fa";

function NavScrollExample() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [expanded, setExpanded] = useState(false);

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

  const toggleDropdown = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  const handleNavClick = () => {
    setExpanded(false);
  };

  return (
    <Navbar
      expand="lg"
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
      fixed="top"
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
    >
      <Container className={styles.container}>
        {/* Left Section: Logo */}
        <Navbar.Brand className={styles.logo} as={NavLink} to="/">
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
            <Nav.Link
              as={NavLink}
              to="/"
              className={styles.navLink}
              onClick={handleNavClick}
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/about-us"
              className={styles.navLink}
              onClick={handleNavClick}
            >
              About Us
            </Nav.Link>

            {/* Services Dropdown */}
            <div
              className={`${styles.menuItem} ${
                activeDropdown === "services" ? styles.show : ""
              }`}
            >
              <span
                className={styles.navLink}
                onClick={() => toggleDropdown("services")}
              >
                Services
                <FaChevronDown
                  className={`${styles.dropdownIcon} ${
                    activeDropdown === "services" ? styles.rotateIcon : ""
                  }`}
                  size={12}
                />
              </span>
              <div className={styles.submenu}>
                <NavLink
                  to="/services/premium-telegram-channel"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Premium Channel
                </NavLink>
                <NavLink
                  to="/services/mcx-commodity"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  MCX Commodity
                </NavLink>
                <NavLink
                  to="/services/intraday-lakhpati-webinar"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Intraday Lakhpati Webinar
                </NavLink>
              </div>
            </div>

            <Nav.Link
              as={NavLink}
              to="/research-reports"
              className={styles.navLink}
              onClick={handleNavClick}
            >
              Research Reports
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/compliance"
              className={styles.navLink}
              onClick={handleNavClick}
            >
              Compliance
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/contact-us"
              className={styles.navLink}
              onClick={handleNavClick}
            >
              Contact Us
            </Nav.Link>

            {/* More Dropdown */}
            <div
              className={`${styles.menuItem} ${
                activeDropdown === "more" ? styles.show : ""
              }`}
            >
              <span
                className={styles.navLink}
                onClick={() => toggleDropdown("more")}
              >
                More
                <FaChevronDown
                  className={`${styles.dropdownIcon} ${
                    activeDropdown === "more" ? styles.rotateIcon : ""
                  }`}
                  size={12}
                />
              </span>
              <div className={styles.submenu}>
                <NavLink
                  to="/more/disclaimer"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Disclaimer
                </NavLink>
                <NavLink
                  to="/more/refund-policy"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Refund Policy
                </NavLink>
                <NavLink
                  to="/more/terms-and-conditions"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Terms And Conditions
                </NavLink>
                <NavLink
                  to="/more/privacy-policy"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Privacy Policy
                </NavLink>
                <NavLink
                  to="/more/customer-grievances"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Customer Grievances
                </NavLink>
                <NavLink
                  to="/more/sebi-terms-and-conditions"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Sebi Terms and Conditions
                </NavLink>
                <NavLink
                  to="/more/pricing"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Pricing
                </NavLink>
                <NavLink
                  to="/more/investor-charter"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Investor Charter
                </NavLink>
                <NavLink
                  to="/more/complaint-board"
                  className={styles.submenuItem}
                  onClick={handleNavClick}
                >
                  Complaint Board
                </NavLink>
              </div>
            </div>
          </Nav>
          {/* Right Section: Buttons */}
          <div className={styles.rightSection}>
            <BootstrapButton
              className={styles.tryFree}
              href="https://t.me/dilsetrader7"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
            >
              Join Telegram
            </BootstrapButton>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavScrollExample;
