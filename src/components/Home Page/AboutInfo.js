import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import './aboutinfo.css';
import teamPhoto from "../../images/team-img-2022.webp";

const AboutUsSlider = lazy(() => import("../About Us/about-us-slider"));

function AboutInfo() {
    const slideArea = useRef(null);
    const [loadSlider, setLoadSlider] = useState(false);

    useEffect(() => {
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
        if (!("IntersectionObserver" in window)) {
            setLoadSlider(true);
            return;
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setLoadSlider(true);
                observer.disconnect();
            }
        }, { rootMargin: "200px" });
        observer.observe(slideArea.current);
        return () => observer.disconnect();
    }, []);

    const cover = <img className="sliding-img" src={teamPhoto} alt="UBC Mars Colony team" loading="lazy" decoding="async" />;
    return (
        <section className="home-about section-space">
            <div className="site-width home-about-layout">
                <div className="home-about-copy">
                    <h2>Who are we?</h2>
                    <p>We are a UBC engineering design team working to make life on Mars sustainable. We build and test new technologies and bring STEM education to our local communities.</p>
                    <a className="site-button site-button-outline" href="/about">Meet the team</a>
                </div>
                <div className="about-slideshow" ref={slideArea}>
                    <Suspense fallback={cover}>{loadSlider ? <AboutUsSlider /> : cover}</Suspense>
                </div>
            </div>
        </section>
    );
}

export default AboutInfo;
