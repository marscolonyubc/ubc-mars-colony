import Socials from "../Extras/Socials";

export default function HeroTextPart() {
  return (
    <div className="hero-copy">
      <p className="hero-intro">An engineering student team</p>
      <h1 className="hero-title">UBC MARS <span>COLONY</span></h1>
      <Socials variant="hero" />
      <div className="site-actions">
        <a className="site-button" href="/projects">Explore our projects</a>
        <a className="site-button site-button-outline" href="https://forms.gle/RgRZqEqwXWYuBBJM9" target="_blank" rel="noreferrer">Apply now</a>
      </div>
    </div>
  );
}
