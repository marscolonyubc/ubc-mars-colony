import { lazy, Suspense, useEffect, useRef, useState } from "react";
import home from "../../content/text/home.yaml";
import site from "../../content/text/site.yaml";
import Footer from "../components/Footer";
import HomeHero from "../components/HomeHero";
import SponsorsSlider from "../components/SponsorsSlider";
import Statistics from "../components/Statistics";
import { Paragraphs } from "../components/Text";
import { imagesInFolder, imageUrl, projects } from "../content";
import "./Home.css";

const PhotoSlideshow = lazy(() => import("../components/PhotoSlideshow"));
const slideshowPhotos = imagesInFolder("home-slideshow");
const homeProjects = projects.filter((project) => project.home_summary);

function AboutSection() {
  const slideArea = useRef(null);
  const [loadSlider, setLoadSlider] = useState(false);

  // Only load the slideshow once the visitor scrolls near it.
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

  const alt = `${site.team_name} team`;
  const cover = <img className="sliding-img" src={slideshowPhotos[0]} alt={alt} loading="lazy" decoding="async" />;

  return (
    <section className="home-about section-space">
      <div className="site-width home-about-layout">
        <div className="home-about-copy">
          <h2>{home.about_heading}</h2>
          <Paragraphs>{home.about}</Paragraphs>
          <a className="site-button site-button-outline" href="/about">Meet the team</a>
        </div>
        <div className="about-slideshow" ref={slideArea}>
          <Suspense fallback={cover}>
            {loadSlider ? <PhotoSlideshow images={slideshowPhotos} alt={alt} /> : cover}
          </Suspense>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="home-project-card">
      <a href={`/${project.slug}`}>
        <img
          className={project.show_whole_image ? "project-image-contained" : undefined}
          src={imageUrl(project.cover_image)}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className="home-project-copy">
          <h3>{project.title}</h3>
          <p>{project.home_summary}</p>
        </div>
      </a>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <main className="home-page">
        <HomeHero />
        <Statistics statistics={home.statistics} />
        <AboutSection />

        <section className="home-projects section-space">
          <div className="site-width">
            <div className="section-heading">
              <h2>{home.projects_heading}</h2>
              <a className="site-button site-button-outline" href="/projects">View all projects</a>
            </div>
            <div className="home-project-grid">
              {homeProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section className="home-supporters light-theme section-space">
          <div className="site-width">
            <div className="supporters-intro">
              <h2>{home.supporters_heading}</h2>
              <div>
                <Paragraphs>{home.supporters}</Paragraphs>
                <div className="site-actions">
                  <a className="site-button" href="/sponsors">Become a sponsor</a>
                  <a className="site-button site-button-secondary" href={site.donate_link} target="_blank" rel="noreferrer">Donate</a>
                </div>
              </div>
            </div>
            <SponsorsSlider />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
