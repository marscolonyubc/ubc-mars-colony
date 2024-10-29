import React from "react";
import Contacts from "../../Extras/Contacts.js";
import eventImage from "../../../images/articleImages/careers-in-space-open-house.jpeg"; 
                        /* ^ Replace this image link with the actual image link ^ */

const Article001 = () => {
    return (
        <div className="article ">
            <div className="main-content">
                {/* Back button */}
                <button>
                    <span className="back-button">
                        <a href="/news">
                            <p>&lt; All News</p>
                        </a>
                    </span>
                </button>

                {/* Article header */}
                <section>
                    <h1>Article Title</h1>
                    <hr></hr>
                    <h6>Operations Sub-Team • <em>Date</em></h6>
                </section>
            
                {/* Main article image */}
                <figure>
                    <img src={eventImage} className="event-image" alt=""></img>
                    <figcaption><em> {/*Image caption here.*/} </em></figcaption>
                </figure>

                {/* Main body text */}
                <section>
                    <br></br>
                    <p>Body text! Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc placerat convallis nisi nec consectetur. Aenean scelerisque vel neque et mollis. Phasellus justo sapien, finibus accumsan iaculis eu, consectetur at felis. Mauris dictum ante non bibendum tempor. Aenean placerat blandit libero, at elementum massa imperdiet quis. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Morbi quis ante eget tellus imperdiet rutrum venenatis non est. Nulla convallis dolor vel ipsum tincidunt iaculis.</p>
                    <p>Body text! Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc placerat convallis nisi nec consectetur. Aenean scelerisque vel neque et mollis. Phasellus justo sapien, finibus accumsan iaculis eu, consectetur at felis. Mauris dictum ante non bibendum tempor. Aenean placerat blandit libero, at elementum massa imperdiet quis. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Morbi quis ante eget tellus imperdiet rutrum venenatis non est. Nulla convallis dolor vel ipsum tincidunt iaculis.</p>
                    <p>Body text! Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc placerat convallis nisi nec consectetur. Aenean scelerisque vel neque et mollis. Phasellus justo sapien, finibus accumsan iaculis eu, consectetur at felis. Mauris dictum ante non bibendum tempor. Aenean placerat blandit libero, at elementum massa imperdiet quis. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Morbi quis ante eget tellus imperdiet rutrum venenatis non est. Nulla convallis dolor vel ipsum tincidunt iaculis.</p>
                    <br></br>
                </section>
                
                <p className="last-updated">----</p>
                <p className="last-updated"><em>Last Updated: {/* Date here. */} </em></p>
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