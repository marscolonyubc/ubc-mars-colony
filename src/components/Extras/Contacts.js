import footerImage from "../../images/mars-bg.webp";
import Socials from "./Socials";
import "./footerStyles.css";

export default function Contacts() {
  return (
    <footer className="site-footer">
      <img className="site-footer-image" src={footerImage} alt="" loading="lazy" decoding="async" />
      <div className="site-width">
        <div className="footer-columns">
          <div>
            <a className="footer-brand" href="/">UBC Mars Colony</a>
            <p className="footer-label">Follow us</p>
            <Socials />
          </div>
          <div>
            <p className="footer-label">Email us</p>
            <a href="mailto:ubcmarscolony@gmail.com">ubcmarscolony@gmail.com</a>
          </div>
          <div>
            <p className="footer-label">Find us</p>
            <address>Lower Mall Research Station<br />2259 Lower Mall, Vancouver, BC</address>
          </div>
        </div>
        <p className="footer-copyright">&copy; {new Date().getFullYear()} UBC Mars Colony</p>
      </div>
    </footer>
  );
}
