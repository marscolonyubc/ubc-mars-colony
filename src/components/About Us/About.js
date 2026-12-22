import iac from "../../images/iac.webp";
import pastCompetition2 from "../../images/pastCompetion2.webp";
import pastCompetition3 from "../../images/pastCompetion3.webp";
import teamPhoto from "../../images/MicrosoftTeams-image (1).webp";
import TeamMembers from "./TeamMembers";
import Banner from "./FAQ/Banner";
import Contacts from "../Extras/Contacts";
import "./About.css";

const competitionPhotos = [iac, pastCompetition2, pastCompetition3];

export default function About() {
  return (
    <>
      <main className="interior-page light-theme about-page">
        <header className="site-width about-page-header">
          <h1>About the team</h1>
          <img src={teamPhoto} alt="UBC Mars Colony team" fetchpriority="high" />
        </header>

        <div className="site-width">
          <section className="about-section about-mission">
            <h2>Our mission</h2>
            <p>To innovate at the frontier of undergraduate engineering and design solutions for living on Mars.</p>
          </section>

          <section className="about-section">
            <h2>Past competitions</h2>
            <div className="competition-photos">
              {competitionPhotos.map((image) => (
                <img key={image} loading="lazy" decoding="async" src={image} alt="" />
              ))}
            </div>
          </section>

          <section className="about-section about-values">
            <h2>Our values</h2>
            <div>
              <p>At UBC Mars Colony, safety is the most important value to uphold. All our members are properly trained and contribute to maintaining a physically and mentally safe work environment. We make sure that all our tasks and projects are conducted with safest procedures possible while making significant progress.</p>
              <p>We promote technical and non-technical experiential learning. During their time at UBC Mars Colony, our members utilize problem-solving, teamwork, flexibility, critical thinking, and other relevant skills to make significant progress and ensure that our projects a success.</p>
              <p>We strive to have great communication to collaborate as a team. For our projects to be completed on time and for our members to learn during the process, collaboration is key to deliver the best possible results and keep the team moving forward.</p>
              <p>We facilitate Mars colonization and add value to the community through our activities. We participate in competitions such as the International Astronautical Congress (IAC) to present our paper on our main project and reach out to schools to get students interested in Mars colonization and the space industry.</p>
              <p>We are open to all regardless of age (actual or perceived), ancestry, colour, family status, marital status, physical or mental disability, place of origin, political belief, race, religion, sex, sexual orientation, gender identity or expression, or criminal conviction unrelated to employment.</p>
            </div>
          </section>

          <section className="about-section about-team-leadership">
            <h2>Team leadership</h2>
            <TeamMembers />
          </section>

          <section className="about-section about-faq">
            <h2>Frequently asked questions</h2>
            <Banner />
          </section>
        </div>
      </main>
      <Contacts />
    </>
  );
}
