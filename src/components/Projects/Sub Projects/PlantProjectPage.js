import PageBanner from "../../Extras/PageBanner";
import Contacts from "../../Extras/Contacts";
import PlantSection from "../../Plant/PlantSection";
import { PLANT_PROJECTS } from "../../Plant/plantProjects";
import "./plant-project-page.css";

const DETAILS = {
  resm: {
    idea: "Nothing in a Mars fuel plant runs without electricity. RESM is our mini solar station: panels supply the plant while the sun is up, and a battery carries it for about an hour when they can’t. It is meant to power the other two projects, MWE and Sabatier.",
    specs: [
      ["Operating point", "500 W"],
      ["Battery life", "1 hour at 500 W"],
      ["Battery capacity", "About 500 Wh"],
      ["Powers", "MWE and Sabatier"],
    ],
  },
  mwe: {
    idea: "Water on Mars comes mixed with perchlorates, salts found across the planet’s soil. MWE deals with those first, then uses electricity from RESM to split the water into hydrogen and oxygen. The hydrogen is the feedstock for the Sabatier reactor.",
    specs: [
      ["Step 1", "Perchlorate handling"],
      ["Step 2", "Electrolysis: 2H₂O → 2H₂ + O₂"],
      ["Step 3", "Hydrogen feed to Sabatier"],
      ["Powered by", "RESM"],
    ],
  },
};

export default function PlantProjectPage({ id }) {
  const project = PLANT_PROJECTS[id];
  const { idea, specs } = DETAILS[id];
  return (
    <>
      <main className="interior-page">
        <PageBanner title={`${project.name}: ${project.fullName}`} />
        <section className="site-width section-space plant-project" aria-labelledby="plant-project-idea">
          <div>
            <h2 id="plant-project-idea">The idea</h2>
            <p>{idea}</p>
            <dl>
              {specs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img src={project.img} alt="" width="900" height="600" />
        </section>
        <PlantSection current={id} title={`Where ${project.name} fits`} />
      </main>
      <Contacts />
    </>
  );
}
