import about from "../../content/text/about.yaml";
import site from "../../content/text/site.yaml";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import TeamLeadership from "../components/TeamLeadership";
import { Paragraphs } from "../components/Text";
import { imagesInFolder, imageUrl } from "../content";
import "./About.css";

export default function About() {
  return (
    <>
      <main className="interior-page light-theme about-page">
        <header className="site-width about-page-header">
          <h1>{about.title}</h1>
          <img src={imageUrl(about.team_photo)} alt={`${site.team_name} team`} fetchpriority="high" />
        </header>

        <div className="site-width">
          <section className="about-section about-mission">
            <h2>{about.mission_heading}</h2>
            <Paragraphs>{about.mission}</Paragraphs>
          </section>

          <section className="about-section">
            <h2>{about.competitions_heading}</h2>
            <div className="competition-photos">
              {imagesInFolder("about/competitions").map((image) => (
                <img key={image} loading="lazy" decoding="async" src={image} alt="" />
              ))}
            </div>
          </section>

          <section className="about-section about-values">
            <h2>{about.values_heading}</h2>
            <div>
              <Paragraphs>{about.values}</Paragraphs>
            </div>
          </section>

          <section className="about-section about-team-leadership">
            <h2>{about.team_heading}</h2>
            <TeamLeadership />
          </section>

          <section className="about-section about-faq">
            <h2>{about.faq_heading}</h2>
            <Faq questions={about.faq} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
