import React, { lazy, Suspense, useEffect, useState } from "react";

import HeroTextPart from "./HeroTextPart";
import Statistics from "../Extras/statistics";
import AboutInfo from "./AboutInfo";
import Contacts from "../Extras/Contacts";

import SponsorsSlider from "../Sponsorships/SponsorsSlider";
import { Parallax } from "react-parallax";
import IMAGES from "../../images/images.js";
import mobileHero from "../../images/main-bg-mobile.webp";
import ProjectBigCard from "./ProjectBigCard";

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
    <div className="site-width home-hero-inner">
      <HeroTextPart />
    </div>
  );

  if (animate) {
    return (
      <Parallax
        bgImage={IMAGES.mainTrans}
        bgImageStyle={{ width: "100%", objectFit: "cover", height: "var(--hero-height)" }}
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

export default function Home() {
  return (
    <>
      <main className="home-page">
        <HomeHero />
        <Statistics />
        <AboutInfo />

        <section className="home-projects section-space">
          <div className="site-width">
            <div className="section-heading">
              <h2>Our projects</h2>
              <a className="site-button site-button-outline" href="/projects">View all projects</a>
            </div>
            <div className="home-project-grid">
              <ProjectBigCard
                bgImg={IMAGES.sabatierImg}
                title="Sabatier Fuel Plant"
                link="/sabatier"
                desc="Designing a full-scale plant to manufacture rocket propellant on Mars."
              />
              <ProjectBigCard
                bgImg={IMAGES.marsChamber}
                contain
                title="Mars Chamber"
                link="/chamber"
                desc="A chamber that recreates Martian temperatures and pressures for testing on Earth."
              />
            </div>
          </div>
        </section>

        <section className="home-supporters light-theme section-space">
          <div className="site-width">
            <div className="supporters-intro">
              <h2>Our supporters</h2>
              <div>
                <p>Our industry and community partners make this work possible. Thank you for supporting the team.</p>
                <div className="site-actions">
                  <a className="site-button" href="/sponsors">Become a sponsor</a>
                  <a className="site-button site-button-secondary" href="https://donate.give.ubc.ca/page/80953/donate/1?transaction.dirgift=UBC+Mars+Colony%20G2316" target="_blank" rel="noreferrer">Donate</a>
                </div>
              </div>
            </div>
            <SponsorsSlider />
          </div>
        </section>
      </main>
      <Contacts />
    </>
  );
}
