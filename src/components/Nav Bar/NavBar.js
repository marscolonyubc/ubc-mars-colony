import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Offcanvas from "react-bootstrap/Offcanvas";
import { useLocation } from "react-router-dom";
import navLogo from "../../images/newLogo.webp";
import ApplyButton from "./applyButton";

const navLinks = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/sponsors", "Sponsors"],
  ["/papers", "Papers"],
];

export default function NavBar() {
  const { pathname } = useLocation();

  return (
    <Navbar expand="md" fixed="top" variant="dark" className="site-nav">
      <div className="site-width nav-inner">
        <Navbar.Brand href="/" className="nav-brand">
          <img src={navLogo} className="nav-logo" alt="UBC Mars Colony home" width="540" height="187" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="site-menu" label="Toggle navigation" />
        <Navbar.Offcanvas id="site-menu" aria-labelledby="site-menu-title" placement="end" className="site-menu">
          <Offcanvas.Header closeButton closeVariant="white">
            <Offcanvas.Title id="site-menu-title">
              <img src={navLogo} className="site-menu-logo" alt="" width="540" height="187" />
              <span className="visually-hidden">Menu</span>
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav className="site-nav-links">
              {navLinks.map(([href, label]) => (
                <Nav.Link key={href} href={href} active={pathname === href} aria-current={pathname === href ? "page" : undefined}>
                  {label}
                </Nav.Link>
              ))}
              <ApplyButton text="Apply" target_link="https://forms.gle/RgRZqEqwXWYuBBJM9" />
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </div>
    </Navbar>
  );
}
