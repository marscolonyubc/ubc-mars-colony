import site from "../../content/text/site.yaml";
import { imageUrl } from "../content";
import SocialLinks from "./SocialLinks";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <img className="site-footer-image" src={imageUrl("site/mars-surface.webp")} alt="" loading="lazy" decoding="async" />
      <div className="site-width">
        <div className="footer-columns">
          <div>
            <a className="footer-brand" href="/">{site.team_name}</a>
            <p className="footer-label">Follow us</p>
            <SocialLinks />
          </div>
          <div>
            <p className="footer-label">Email us</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div>
            <p className="footer-label">Find us</p>
            <address>{site.address.trim()}</address>
          </div>
        </div>
        <p className="footer-copyright">&copy; {new Date().getFullYear()} {site.team_name}</p>
      </div>
    </footer>
  );
}
