import React from 'react';
import {
    FaEnvelope,
    FaInstagram,
    FaLinkedinIn,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './socials.css';

function Socials({ variant = "footer" }) {
    return (
        <div className={`social-links social-links--${variant}`}>
            <a href="https://www.instagram.com/ubcmarscolony/?hl=en" title="Instagram" target="_blank" rel="noreferrer"><FaInstagram aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/company/ubc-mars-colony/?originalSubdomain=ca" title="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden="true" /></a>
            <a href="https://x.com/ubc_mars_colony" title="X" target="_blank" rel="noreferrer"><FaXTwitter aria-hidden="true" /></a>
            <a href="mailto:ubcmarscolony@gmail.com" title="Email"><FaEnvelope aria-hidden="true" /></a>
        </div>
    );
}

export default Socials;