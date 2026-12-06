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
        <div className="about-informations">
            <div className="about-title">
                <h1 className='big-title'>WHO<br/>ARE<br/>WE?</h1>
                <div className="sliding-img about-slideshow" ref={slideArea}>
                    <Suspense fallback={cover}>{loadSlider ? <AboutUsSlider /> : cover}</Suspense>
                </div>
            </div>
            <p className="about-desc">We are a design team focused on the goal of making life on Mars sustainable, while also expanding horizons in our local communities, through the technical innovations while nurturing growth and diversity in the next generation of STEM education.</p>
        </div>
    );
}

export default AboutInfo;