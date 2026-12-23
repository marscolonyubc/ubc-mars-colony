import { useCallback, useEffect, useRef, useState } from "react";
import { imageUrl } from "../content";
import "./ProjectRow.css";

function ProjectTile({ project }) {
  return (
    <li className="project-tile">
      <a href={`/${project.slug}`}>
        <img
          className={project.show_whole_image ? "project-image-contained" : undefined}
          src={imageUrl(project.cover_image)}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span className={`project-tile-status ${project.ongoing ? "is-ongoing" : "is-past"}`}>
          {project.ongoing ? "Ongoing" : "Past project"}
        </span>
        <div className="project-tile-copy">
          <h3>{project.title}</h3>
          <p>{project.home_summary ?? project.tagline}</p>
        </div>
      </a>
    </li>
  );
}

/** A sideways-scrolling row of project tiles, with arrow buttons on desktop. */
export default function ProjectRow({ projects, label }) {
  const track = useRef(null);
  const [canScroll, setCanScroll] = useState({ back: false, forward: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanScroll({
      back: el.scrollLeft > 4,
      forward: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (direction) => {
    const el = track.current;
    const smooth = !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <div className="project-row">
      <ul className="project-row-track" ref={track} aria-label={label}>
        {projects.map((project) => (
          <ProjectTile key={project.slug} project={project} />
        ))}
      </ul>
      {canScroll.back && (
        <button type="button" className="project-row-arrow is-back" onClick={() => scroll(-1)} aria-label="Scroll projects back">
          <span aria-hidden="true">‹</span>
        </button>
      )}
      {canScroll.forward && (
        <button type="button" className="project-row-arrow is-forward" onClick={() => scroll(1)} aria-label="Scroll to more projects">
          <span aria-hidden="true">›</span>
        </button>
      )}
    </div>
  );
}
