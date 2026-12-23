import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";
import { useEffect, useState } from "react";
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

/** True while the page is scrolled to the very top. */
function useAtTop() {
  const [atTop, setAtTop] = useState(() => window.scrollY < 40);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return atTop;
}

/**
 * True while a mouse pointer is near the top edge of the window. The bar shows once the pointer comes
 * within `reveal` pixels and stays while it is within `keep` pixels (enough to cover the bar), so moving
 * onto the links doesn't hide it again. Only listens while `enabled`.
 */
function usePointerNearTop(enabled, reveal = 80, keep = 120) {
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setNear(false);
      return undefined;
    }
    const update = (event) => {
      if (event.pointerType !== "mouse") return;
      setNear((was) => event.clientY < (was ? keep : reveal));
    };
    const leave = () => setNear(false);
    window.addEventListener("pointermove", update, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", update);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [enabled, reveal, keep]);

  return near;
}

export default function NavBar() {
  const { pathname } = useLocation();
  const atTop = useAtTop();
  const onHomeTop = pathname === "/" && atTop;
  const pointerNearTop = usePointerNearTop(onHomeTop);
  // On the home page the bar stays out of the way of the big Mars picture until the visitor scrolls
  // or moves the mouse up to the top edge.
  const hidden = onHomeTop && !pointerNearTop;

  return (
    <Navbar expand="md" fixed="top" variant="dark" className={hidden ? "site-nav site-nav-hidden" : "site-nav"}>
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
