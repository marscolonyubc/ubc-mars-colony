import React from 'react';
import "./sabatier-style.css";
import items from "./sabatierTimelineItems";
import ProjectDetails from "../ProjectDetails";
import Contacts from "../../Extras/Contacts";
import PlantSection from "../../Plant/PlantSection";
import {Badge} from "react-bootstrap";


const timeline = [...items].reverse();

function SabatierPage() {
    return (
        <div className="project-detail">
            <section id="sec-sabatier-title">
                <div className="main-title-airlock">
                    <div>
                        <h4>
                            <Badge pill bg="success">Complete</Badge>
                        </h4>
                    </div>
                    <h1> SABATIER <br/> REACTOR</h1>
                    <h3><i>The quest to make fuel on Mars</i></h3>
                </div>
            </section>

            <section id="sec-the-idea">
                <div className="ideaInformations">
                    <h2 className="idea-title">The idea</h2>
                    <p className="idea-text">The unique atmospheric and geological features on Mars allow for in-situ
                        production of methalox (liquid methane-liquid oxygen) propellant, which would make Mars return
                        missions more feasible. Methalox is easier to handle and store compared to conventional liquid
                        hydrogen propellant. For example, SpaceX has unveiled plans for a reusable launch vehicle,
                        Starship, and the accompanying Mars mission architecture, which relies on in-situ propellant
                        production to supply fuel for the trip back to Earth. Before such a system can be deployed on
                        Mars, a feasibility study and rigorous tests at smaller scales must be conducted on Earth.</p>
                </div>
            </section>

            <PlantSection current="sabatier" title="Where Sabatier fits" />

            <div className="title-seperator">
                <h2>Details</h2>
            </div>

            <section id="sec-details">
                <ProjectDetails/>
            </section>

            <section aria-labelledby="sabatier-timeline-title">
                <div className="title-seperator">
                    <h2 id="sabatier-timeline-title">Project timeline</h2>
                </div>
                <ol className="site-width sabatier-timeline">
                    {timeline.map(({ title, cardTitle, cardDetailedText, media }) => (
                        <li key={cardTitle}>
                            <div className="sabatier-milestone">
                                <p className="sabatier-milestone-date">{title}</p>
                                <h3>{cardTitle}</h3>
                                {cardDetailedText && <p>{cardDetailedText}</p>}
                            </div>
                            {media && (
                                <figure>
                                    <img src={media.source.url} alt={cardTitle} loading="lazy" decoding="async" />
                                </figure>
                            )}
                        </li>
                    ))}
                </ol>
            </section>
            <Contacts />
        </div>
    );
}

export default SabatierPage;