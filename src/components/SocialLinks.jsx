import { FaEnvelope, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import site from "../../content/text/site.yaml";
import "./SocialLinks.css";

export default function SocialLinks({ variant = "footer" }) {
  return (
    <div className={`social-links social-links--${variant}`}>
      <a href={site.instagram} title="Instagram" target="_blank" rel="noreferrer"><FaInstagram aria-hidden="true" /></a>
      <a href={site.linkedin} title="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden="true" /></a>
      <a href={site.x} title="X" target="_blank" rel="noreferrer"><FaXTwitter aria-hidden="true" /></a>
      <a href={`mailto:${site.email}`} title="Email"><FaEnvelope aria-hidden="true" /></a>
    </div>
  );
}
