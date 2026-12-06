import React from 'react';
import PageBanner from "../Extras/PageBanner";
import IMAGES from "../../images/images";
import Contacts from "../Extras/Contacts";
import FeaturedProject from "./FeaturedProject";
import "./Projects.css";

const Projects = () => {
  return (
    <>
      <main className="interior-page">
        <PageBanner title="Our projects" />
        <div className="site-width project-list section-space">
          <FeaturedProject Title={"Sabatier Fuel Plant"}
                           Subtitle={"The quest for fuel on Mars"}
                           desc={"The Sabatier Fuel Plant Project aims to propose plans for a full-scale propellant manufacturing plant based on SpaceX's Mars mission architecture."}
                           ImageLink={IMAGES.sabatierImg}
                           link="/sabatier"
                           ongoing={true}
          />
          <FeaturedProject Title={"Mars Chamber"}
                           Subtitle={"Test for Mars on Earth"}
                           desc={"The Martian Atmospheric Simulation Chamber (MASC) is a completed project that built a chamber for testing products in simulated Martian low-temperature and low-pressure conditions."}
                           ImageLink={IMAGES.marsChamber}
                           contain
                           link="/chamber"
                           ongoing={false}
          />
          <FeaturedProject Title={"Mars Farming Project"}
                           Subtitle={"Bringing all your food along for a two-year mission is impractical"}
                           desc={"The Mars Farming project started in October 2020 with the goal of providing a consistent food supply for crewed missions to Mars."}
                           ImageLink={IMAGES.farmingImg}
                           link="/farming"
                           ongoing={false}
          />
          <FeaturedProject Title={"Airlock Inauguration"}
                           Subtitle={"The Inaugural Project"}
                           desc={"Our first highlight project was to design, prototype, and manufacture a functional and collapsible airlock."}
                           ImageLink={IMAGES.hero_1}
                           link="/airlock"
                           ongoing={false}
          />
          <FeaturedProject Title={"Helios"}
                           Subtitle={"Harvesting helium-3 from the Moon"}
                           desc={"The Moon is constantly bathed in a stream of Helium-3 coming from the Sun. He-3 is a clean fuel for nuclear fusion reactors, and this project set out to plan the harvest of this resource."}
                           ImageLink={IMAGES.heliosImg}
                           ongoing={false}
                           link="/helios"/>

        </div>
      </main>
      <Contacts />
    </>
  );
};

export default Projects;
