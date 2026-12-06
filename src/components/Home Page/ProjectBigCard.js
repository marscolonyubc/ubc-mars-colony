import React from 'react';
import "./project-card.css";

function ProjectBigCard(props) {
    return (
        <div className="project-card-main">
            <img className="project-card-image" src={props.bgImg} alt="" loading="lazy" decoding="async" />
            <a href={props.link} className="clickable">
                <p className="project-desc">{props.desc}</p>
                <h1 className="project-name">{props.title}</h1>
            </a>
        </div>
    );
}

export default ProjectBigCard;