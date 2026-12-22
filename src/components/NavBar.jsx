import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";
import { useLocation } from "react-router-dom";
import site from "../../content/text/site.yaml";
import { imageUrl } from "../content";

const navLinks = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/sponsors", "Sponsors"],
  ["/papers", "Papers"],
];
const logo = imageUrl("site/logo-with-name.webp");

export default function NavBar() {
  const { pathname } = useLocation();

  return (
    <Navbar expand="md" fixed="top" variant="dark" className="site-nav">
      <div className="site-width nav-inner">
        <Navbar.Brand href="/" className="nav-brand">
          <img src={logo} className="nav-logo" alt={`${site.team_name} home`} width="540" height="187" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="site-menu" label="Toggle navigation" />
        <Navbar.Offcanvas id="site-menu" aria-labelledby="site-menu-title" placement="end" className="site-menu">
          <Offcanvas.Header closeButton closeVariant="white">
            <Offcanvas.Title id="site-menu-title">
              <img src={logo} className="site-menu-logo" alt="" width="540" height="187" />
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
              <a className="site-button site-button-outline" href={site.apply_link} target="_blank" rel="noopener noreferrer">
                Apply
              </a>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </div>
    </Navbar>
  );
}
