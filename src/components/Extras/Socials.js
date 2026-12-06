import React from 'react';
import {
    FaEnvelope,
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaTwitter,
} from 'react-icons/fa';
import './socials.css';

function Socials({ variant = "footer" }) {
    return (
        <div className={`social-links social-links--${variant}`}>
            <a href="https://www.instagram.com/ubcmarscolony/?hl=en" title="Instagram" target="_blank" rel="noreferrer"><FaInstagram aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/company/ubc-mars-colony/?originalSubdomain=ca" title="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden="true" /></a>
            <a href="https://www.facebook.com/ubcmarscolony/" title="Facebook" target="_blank" rel="noreferrer"><FaFacebookF aria-hidden="true" /></a>
            <a href="https://twitter.com/ubc_mars_colony?lang=en" title="Twitter" target="_blank" rel="noreferrer"><FaTwitter aria-hidden="true" /></a>
            <a href="mailto:ubcmarscolony@gmail.com" title="Email"><FaEnvelope aria-hidden="true" /></a>
        </div>
    );
}

export default Socials;