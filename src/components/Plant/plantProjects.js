import resmImg from "../../images/plant/resm.webp";
import mweImg from "../../images/plant/mwe.webp";
import sabatierImg from "../../images/plant/sabatier-render.webp";

// The three projects that make up the small-scale fuel plant.
export const PLANT_PROJECTS = {
  resm: {
    id: "resm",
    name: "RESM",
    fullName: "Renewable Energy System on Mars",
    role: "Makes the power",
    link: "/resm",
    img: resmImg,
    status: "Ongoing",
    ongoing: true,
    summary: "A 500 W mini solar station with a one-hour battery. It runs the rest of the plant.",
  },
  mwe: {
    id: "mwe",
    name: "MWE",
    fullName: "Martian Water Electrolyzer",
    role: "Makes the hydrogen",
    link: "/mwe",
    img: mweImg,
    status: "Ongoing",
    ongoing: true,
    summary: "Deals with the perchlorate salts in Martian water, then splits the water into hydrogen and oxygen.",
  },
  sabatier: {
    id: "sabatier",
    name: "Sabatier",
    fullName: "Sabatier Reactor",
    role: "Makes the methane",
    link: "/sabatier",
    img: sabatierImg,
    status: "Complete",
    ongoing: false,
    summary: "Turns hydrogen and carbon dioxide into methane. Built, run and confirmed in the lab.",
  },
};
