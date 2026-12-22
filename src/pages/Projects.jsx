import Footer from "../components/Footer";
import PageBanner from "../components/PageBanner";
import { Paragraphs } from "../components/Text";
import { imageUrl, projects } from "../content";
import "./Projects.css";

function ProjectListItem({ project }) {
  const link = `/${project.slug}`;

  return (
    <article className="project-list-item">
      <a className="project-list-photo" href={link} aria-label={project.title}>
        <img
          className={project.show_whole_image ? "project-image-contained" : undefined}
          loading="lazy"
          decoding="async"
          alt=""
          src={imageUrl(project.cover_image)}
        />
      </a>
      <div className="project-list-copy">
        <p className={`project-list-status ${project.ongoing ? "is-ongoing" : "is-past"}`}>
          {project.ongoing ? "Ongoing" : "Past project"}
        </p>
        <h2>{project.title}</h2>
        <p className="project-list-subtitle">{project.tagline}</p>
        <Paragraphs>{project.summary}</Paragraphs>
        <a className="site-button site-button-secondary project-learn-more" href={link} aria-label={`Learn more about ${project.title}`}>
          Learn more
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <>
      <main className="interior-page light-theme">
        <PageBanner title="Our projects" toLight />
        <div className="site-width project-list section-space">
          {projects.map((project) => (
            <ProjectListItem key={project.slug} project={project} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
