import { lazy, Suspense, useEffect, useState } from "react";
import { Parallax } from "react-parallax";
import home from "../../content/text/home.yaml";
import site from "../../content/text/site.yaml";
import { imageUrl } from "../content";
import SocialLinks from "./SocialLinks";

const HeroParticles = lazy(() => import("./HeroParticles"));
const desktopMotionQuery =
  "(min-width: 769px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const desktopImage = imageUrl("site/home-hero-desktop.webp");
const phoneImage = imageUrl("site/home-hero-phone.webp");

/** True on desktops that allow motion. Phones get a plain image instead of the moving background. */
function useDesktopMotion() {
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

  return animate;
}

export default function HomeHero() {
  const animate = useDesktopMotion();

  const text = (
    <div className="site-width home-hero-inner">
      <div className="hero-copy">
        <p className="hero-intro">{home.intro}</p>
        <h1 className="hero-title">UBC MARS <span>COLONY</span></h1>
        <SocialLinks variant="hero" />
        <div className="site-actions">
          <a className="site-button" href="/projects">Explore our projects</a>
          <a className="site-button site-button-outline" href={site.apply_link} target="_blank" rel="noreferrer">Apply now</a>
        </div>
      </div>
      {home.hero_image_credit && <p className="hero-credit">{home.hero_image_credit}</p>}
    </div>
  );

  if (animate) {
    return (
      <Parallax
        bgImage={desktopImage}
        bgImageStyle={{ width: "100%", objectFit: "cover", height: "var(--hero-height)" }}
        strength={150}
      >
        <div className="Main-hero-part">
          {text}
          <Suspense fallback={null}>
            <HeroParticles />
          </Suspense>
        </div>
      </Parallax>
    );
  }

  return (
    <div className="Main-hero-part static-hero">
      <picture>
        <source media="(orientation: portrait) and (max-width: 768px)" srcSet={phoneImage} />
        <img src={desktopImage} alt="" fetchpriority="high" />
      </picture>
      {text}
    </div>
  );
}
