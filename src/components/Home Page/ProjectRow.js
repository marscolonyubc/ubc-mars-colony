import { useCallback, useEffect, useRef, useState } from "react";
import IMAGES from "../../images/images.js";
import ProjectBigCard from "./ProjectBigCard";
import { PLANT_PROJECTS } from "../Plant/plantProjects";

const { resm, mwe, sabatier } = PLANT_PROJECTS;

const PROJECTS = [
  { title: resm.name, link: resm.link, img: resm.img, ongoing: true, desc: resm.summary },
  { title: mwe.name, link: mwe.link, img: mwe.img, ongoing: true, desc: mwe.summary },
  {
    title: sabatier.fullName,
    link: sabatier.link,
    img: sabatier.img,
    status: sabatier.status,
    desc: sabatier.summary,
  },
  {
    title: "Mars Chamber",
    link: "/chamber",
    img: IMAGES.marsChamber,
    contain: true,
    desc: "A chamber that recreates Martian temperatures and pressures for testing on Earth.",
  },
  {
    title: "Mars Farming",
    link: "/farming",
    img: IMAGES.farmingImg,
    desc: "Growing a consistent food supply for crewed missions to Mars.",
  },
  {
    title: "Airlock",
    link: "/airlock",
    img: IMAGES.hero_1,
    desc: "Our inaugural project: a functional, collapsible airlock.",
  },
  {
    title: "Helios",
    link: "/helios",
    img: IMAGES.heliosImg,
    desc: "Planning the harvest of helium-3, a clean fusion fuel, from the Moon.",
  },
];

export default function ProjectRow() {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateArrows();
    track.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      track.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  const scrollByPage = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * track.clientWidth * 0.9, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="project-row">
      <button
        type="button"
        className="project-row-arrow is-prev"
        aria-label="Previous projects"
        onClick={() => scrollByPage(-1)}
        disabled={!canPrev}
      >
        <span aria-hidden="true">‹</span>
      </button>
      <ul className="project-row-track" ref={trackRef}>
        {PROJECTS.map((p) => (
          <li key={p.link} className="project-row-item">
            <ProjectBigCard
              bgImg={p.img}
              contain={p.contain}
              title={p.title}
              link={p.link}
              desc={p.desc}
              status={p.status ?? (p.ongoing ? "Ongoing" : "Past project")}
              ongoing={p.ongoing}
            />
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="project-row-arrow is-next"
        aria-label="More projects"
        onClick={() => scrollByPage(1)}
        disabled={!canNext}
      >
        <span aria-hidden="true">›</span>
      </button>
    </div>
  );
}
