import site from "../../content/text/site.yaml";
import sponsors from "../../content/text/sponsors.yaml";
import Footer from "../components/Footer";
import PageBanner from "../components/PageBanner";
import SponsorsSlider from "../components/SponsorsSlider";
import { Paragraphs } from "../components/Text";
import { pdfUrl } from "../content";

export default function Sponsors() {
  return (
    <>
      <main className="interior-page light-theme sponsors-page">
        <PageBanner title={sponsors.title} toLight />
        <section className="site-width section-space">
          <div className="supporters-intro">
            <h2 className="sponsor-heading">{sponsors.heading}</h2>
            <div>
              <Paragraphs>{sponsors.text}</Paragraphs>
              <div className="site-actions">
                <a className="site-button" href={pdfUrl(sponsors.sponsorship_guide)}>Sponsorship guide (PDF)</a>
                <a className="site-button site-button-secondary" href={site.donate_link}>Donate</a>
              </div>
            </div>
          </div>
          <div className="sponsor-logos">
            <SponsorsSlider />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
