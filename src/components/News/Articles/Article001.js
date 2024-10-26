import React from "react";
import Contacts from "../../Extras/Contacts.js";
import eventImage from "../../../images/articleImages/careers-in-space-open-house.jpeg";
import {Col, Row} from "react-bootstrap";

const Article001 = () => {
    return (
        <div className="article ">
            <div className="main-content">
                {/* ADD A BACK BUTTON */}
                <button>
                    <span className="back-button">
                        <a href="/news">
                            <p>&lt; All News</p>
                        </a>
                    </span>
                </button>

                <section>
                    <h1>UBC Mars Colony at Careers in Space</h1>
                    <hr></hr>
                    <h6>Operations Sub-Team • <em>October 25, 2025</em></h6>
                </section>
            
                <figure>
                    <img src={eventImage} className="event-image"></img>
                    <figcaption><em>Image caption here. (this is a sample image)</em></figcaption>
                </figure>

                <section>
                    <br></br>
                    <p>Catch us at the Henry Angus Building on [Date] at the Careers in Space open house! Don't miss this opportunity to meet a few of the team members and take a look at our completed Sabatier Reactor.</p>
                    <p>Body text! Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc placerat convallis nisi nec consectetur. Aenean scelerisque vel neque et mollis. Phasellus justo sapien, finibus accumsan iaculis eu, consectetur at felis. Mauris dictum ante non bibendum tempor. Aenean placerat blandit libero, at elementum massa imperdiet quis. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Morbi quis ante eget tellus imperdiet rutrum venenatis non est. Nulla convallis dolor vel ipsum tincidunt iaculis.</p>
                    <p>Body text! Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc placerat convallis nisi nec consectetur. Aenean scelerisque vel neque et mollis. Phasellus justo sapien, finibus accumsan iaculis eu, consectetur at felis. Mauris dictum ante non bibendum tempor. Aenean placerat blandit libero, at elementum massa imperdiet quis. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Morbi quis ante eget tellus imperdiet rutrum venenatis non est. Nulla convallis dolor vel ipsum tincidunt iaculis.</p>
                    <br></br>
                </section>
                
                <p className="last-updated">----</p>
                <p className="last-updated"><em>Last Updated: October 25, 2024</em></p>
            </div>

            {/* Footer */}
            <section>
                <div className="contact-us">
                    <Contacts bgcolor={"red-footer"}/>
                </div>
            </section>
        </div>
    )
}

export default Article001;