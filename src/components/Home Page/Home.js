// react
import React, { lazy, Suspense, useEffect, useState } from "react";

// import Preloader from "../src/components/Pre";
import HeroTextPart from "./HeroTextPart";
import Statistics from "../Extras/statistics";
import AboutInfo from "./AboutInfo";
import Contacts from "../Extras/Contacts";

import SponsorsSlider from "../Sponsorships/SponsorsSlider";
import { Parallax } from "react-parallax";
import IMAGES from "../../images/images.js";
import CustomButton from "../Extras/CustomButton";
import mobileHero from "../../images/main-bg-mobile.webp";
import ProjectBigCard from "./ProjectBigCard";
import CustomButtonDown from "../Extras/CustomButtonDown";

const ParticleBg = lazy(() => import("./ParticleBg"));
const desktopMotionQuery =
  "(min-width: 769px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function HomeHero() {
  const [animate, setAnimate] = useState(() => window.matchMedia?.(desktopMotionQuery).matches ?? false);

  useEffect(() => {
    const query = window.matchMedia?.(desktopMotionQuery);
    if (!query) return;

    const update = () => setAnimate(query.matches);

    if (query.addEventListener) {
      query.addEventListener("change", update);
      return () => query.removeEventListener("change", update);
    }

    query.addListener(update);
    return () => query.removeListener(update);
  }, []);

  const text = (
    <div className="main-hero-text-part">
      <HeroTextPart />
    </div>
  );

  if (animate) {
    return (
      <Parallax
        bgImage={IMAGES.mainTrans}
        bgImageStyle={{ width: "100%", objectFit: "cover", height: "100vh" }}
        strength={150}
      >
        <div className="Main-hero-part">
          {text}
          <Suspense fallback={null}>
            <ParticleBg />
          </Suspense>
        </div>
      </Parallax>
    );
  }

  return (
    <div className="Main-hero-part static-hero">
      <picture>
        <source media="(orientation: portrait) and (max-width: 768px)" srcSet={mobileHero} />
        <img src={IMAGES.mainTrans} alt="" fetchpriority="high" />
      </picture>
      {text}
    </div>
  );
}

const Home = () => {
  return (
    <div>
      <HomeHero />
      {/*End hero-section*/}

      {/*About us section*/}
      <div className="about-us">
        <Statistics />
        <AboutInfo />
      </div>
      {/* End About Us section */}

      {/*Projects section*/}
      <div className="projects">
        <div className="project-main-title">
          <h1>OUR PROJECTS</h1>
        </div>
        <div className="cards">
          <ProjectBigCard
            bgImg={IMAGES.sabatierImg}
            title="Sabatier Fuel Plant"
            link="sabatier"
            desc="The Sabatier Fuel Plant Project aims to propose plans for a full-scale propellant manufacturing plant based on SpaceX's Mars mission architecture."
          />
          <ProjectBigCard
            bgImg={IMAGES.marsChamber}
            title="Mars Chamber"
            link="Chamber"
            desc="The Martian Atmospheric Simulation Chamber (MASC) is a completed project that built a chamber for testing products in simulated Martian low-temperature and low-pressure conditions."
          />
        </div>
      </div>
      {/*end projects section*/}

      {/* Sponsors sections */}
      <div className="mb-16">
        <div className="sponsors-part">
          <h1 className="text-center">OUR SUPPORTERS</h1>
          <p>
            Thank you! We rely heavily on the support to industry and community
            partners like all those listed on this page. Their generosity has
            allowed us to achieve more that any of us thought possible.
          </p>
          <div className="buttons">
            <CustomButtonDown
              target_link="/sponsors"
              text={"Learn More"}
              color={"startingred"}
            />
            <CustomButton
              target="_blank"
              target_link="https://donate.give.ubc.ca/page/80953/donate/1?transaction.dirgift=UBC+Mars+Colony%20G2316"
              text={"Sponsor Us"}
              color={"red"}
            />
          </div>
        </div>

        <div className="slider-box">
          <SponsorsSlider/>
        </div>
      </div>
      {/*End sponsors section*/}

      {/*Contacts footer*/}
      <div className="contact-us">
        <Contacts bgcolor={"red-footer"} />
      </div>

      <div
        className="text-center p-3 text-white"
        style={{ backgroundColor: "black" }}
      >
        © 2025 Copyright: UBCmarscolony.com
      </div>
      {/*end contacts section*/}
    </div>
  );
};

export default Home;
