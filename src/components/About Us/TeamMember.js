import React from "react";
import { FaEnvelope, FaLinkedinIn } from "react-icons/fa";
import "./TeamMem.css";

function TeamMember(props) {
  return (
    <div className="m-3">
      <div className="team-card">
        <div className="team-member-info">
          <h3>{props.name}</h3>
          <span className="member-title">{props.title}</span>
          <div className="member-links">
            <a target="_blank" rel="noreferrer" href={props.email}>
              <FaEnvelope aria-hidden="true" /> Email
            </a>
            <a target="_blank" rel="noreferrer" href={props.linkedin}>
              <FaLinkedinIn aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default TeamMember;
