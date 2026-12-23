import page from "../../content/text/projects-page.yaml";
import FuelPlantRender from "../components/FuelPlantRender";
import Footer from "../components/Footer";
import PageBanner from "../components/PageBanner";
import { Paragraphs, Text } from "../components/Text";
import { featuredProjects, imageUrl, otherProjects, systemProjects } from "../content";
import "./Projects.css";

function StatusBadge({ project }) {
  return (
    <p className={`project-list-status ${project.ongoing ? "is-ongoing" : "is-past"}`}>
      {project.ongoing ? "Ongoing" : "Past project"}
    </p>
  );
}

function ProjectPhoto({ project, className = "project-list-photo" }) {
  return (
    <a className={className} href={`/${project.slug}`} aria-label={project.title}>
      <img
        className={project.show_whole_image ? "project-image-contained" : undefined}
        loading="lazy"
        decoding="async"
        alt=""
        src={imageUrl(project.cover_image)}
      />
    </a>
  );
}

function FeaturedProject({ project }) {
  const link = `/${project.slug}`;
  return (
    <article className="featured-project">
      <ProjectPhoto project={project} className="project-list-photo featured-project-photo" />
      <div className="project-list-copy">
        <p className="featured-project-label">{page.featured_label}</p>
        <StatusBadge project={project} />
        <h2>
          {project.title}
          {project.short_name && <span className="project-short-name"> ({project.short_name})</span>}
        </h2>
        <p className="project-list-subtitle">{project.tagline}</p>
        <Paragraphs>{project.summary}</Paragraphs>
        <div className="site-actions">
          <a className="site-button" href={link} aria-label={`${page.learn_more}: ${project.title}`}>
            {page.learn_more}
          </a>
          <a className="site-button site-button-secondary" href="/sponsors">
            {page.sponsor_button}
          </a>
        </div>
      </div>
    </article>
  );
}

function SystemStep({ project }) {
  return (
    <li className="system-step">
      <a href={`/${project.slug}`}>
        <span className="system-step-number">
          {page.step_label} {project.system_step}
        </span>
        <h3>
          {project.short_name}
          <small>{project.title}</small>
        </h3>
        <p>
          <Text>{project.system_role}</Text>
        </p>
        <span className="system-step-more">{page.learn_more} →</span>
      </a>
    </li>
  );
}

function ProjectListItem({ project }) {
  const link = `/${project.slug}`;

  return (
    <article className="project-list-item">
      <ProjectPhoto project={project} />
      <div className="project-list-copy">
        <StatusBadge project={project} />
        <h2>{project.title}</h2>
        <p className="project-list-subtitle">{project.tagline}</p>
        <Paragraphs>{project.summary}</Paragraphs>
        <a className="site-button site-button-secondary project-learn-more" href={link} aria-label={`${page.learn_more} about ${project.title}`}>
          {page.learn_more}
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <>
      <main className="interior-page light-theme">
        <PageBanner title={page.title} toLight />

        {featuredProjects.length > 0 && (
          <section className="site-width section-space featured-projects">
            {featuredProjects.map((project) => (
              <FeaturedProject key={project.slug} project={project} />
            ))}
          </section>
        )}

        {systemProjects.length > 0 && (
          <section className="fuel-plant-band section-space" aria-labelledby="fuel-plant-heading">
            <div className="site-width">
              <div className="fuel-plant-intro">
                <h2 id="fuel-plant-heading">{page.system_heading}</h2>
                <Paragraphs>{page.system_intro}</Paragraphs>
              </div>
              <FuelPlantRender projects={systemProjects} />
              <ol className="system-steps">
                {systemProjects.map((project) => (
                  <SystemStep key={project.slug} project={project} />
                ))}
              </ol>
            </div>
          </section>
        )}

        {otherProjects.length > 0 && (
          <section className="site-width section-space">
            <h2 className="project-group-heading">{page.others_heading}</h2>
            <div className="project-list">
              {otherProjects.map((project) => (
                <ProjectListItem key={project.slug} project={project} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
