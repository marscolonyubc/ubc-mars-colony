import PageBanner from "../Extras/PageBanner";
import Spon from "../../Assets/MarsColonyUBC26-27SponsorshipGuide.pdf";
import Contacts from "../Extras/Contacts";
import SponsorsSlider from "./SponsorsSlider";

export default function Sponserships() {
  return (
    <>
      <main className="interior-page light-theme sponsors-page">
        <PageBanner title="Our sponsors" toLight />
        <section className="site-width section-space">
          <div className="supporters-intro">
            <h2 className="sponsor-heading">Support the team</h2>
            <div>
              <p>Our industry and community partners support our engineering projects and outreach. Download our sponsorship guide to learn how you can contribute.</p>
              <div className="site-actions">
                <a className="site-button" href={Spon}>Sponsorship guide (PDF)</a>
                <a className="site-button site-button-secondary" href="https://donate.give.ubc.ca/page/80953/donate/1?transaction.dirgift=UBC+Mars+Colony%20G2316">Donate</a>
              </div>
            </div>
          </div>
          <div className="sponsor-logos">
            <SponsorsSlider />
          </div>
        </section>
      </main>
      <Contacts />
    </>
  );
}
