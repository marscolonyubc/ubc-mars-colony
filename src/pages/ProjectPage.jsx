import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import Row from "react-bootstrap/Row";
import Tab from "react-bootstrap/Tab";
import { Navigate, useParams } from "react-router-dom";
import page from "../../content/text/projects-page.yaml";
import Footer from "../components/Footer";
import FuelPlantRender from "../components/FuelPlantRender";
import ProjectRow from "../components/ProjectRow";
import { Paragraphs, Text } from "../components/Text";
import { imagesInFolder, imageUrl, projects, systemProjects } from "../content";
import "./ProjectPage.css";

function DetailTabs({ details }) {
  return (
    <Tab.Container id="project-details" defaultActiveKey={details[0].tab}>
      <Row>
        <Col sm={3}>
          <Nav variant="pills" className="flex-column">
            {details.map(({ tab }) => (
              <Nav.Item key={tab}>
                <Nav.Link eventKey={tab}><Text>{tab}</Text></Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
        </Col>
        <Col sm={9}>
          <Tab.Content>
            {details.map(({ tab, text }) => (
              <Tab.Pane key={tab} eventKey={tab}>
                <Paragraphs>{text}</Paragraphs>
              </Tab.Pane>
            ))}
          </Tab.Content>
        </Col>
      </Row>
    </Tab.Container>
  );
}

function Timeline({ milestones }) {
  return (
    <ol className="project-timeline">
      {milestones.map(({ date, title, text, image }) => (
        <li key={title}>
          <div className="project-milestone">
            <p className="project-milestone-date">{date}</p>
            <h3>{title}</h3>
            {text && <Paragraphs>{text}</Paragraphs>}
          </div>
          {image && (
            <figure>
              <img src={imageUrl(image)} alt={title} loading="lazy" decoding="async" />
            </figure>
          )}
        </li>
      ))}
    </ol>
  );
}

/** For the fuel plant projects: the drawing with this part lit up, and links to the steps before and after. */
function PlantSection({ slug }) {
  const index = systemProjects.findIndex((project) => project.slug === slug);
  if (index < 0) return null;
  const previous = systemProjects[index - 1];
  const next = systemProjects[index + 1];

  return (
    <section className="site-width project-section project-plant">
      <h2>{page.plant_heading}</h2>
      <p className="project-plant-role">
        <Text>{systemProjects[index].system_role}</Text>
      </p>
      <FuelPlantRender projects={systemProjects} current={slug} />
      <nav className="project-step-nav" aria-label={page.system_heading}>
        {previous ? (
          <a href={`/${previous.slug}`} className="is-previous">
            <small>← {page.previous_step}</small>
            <span>
              {previous.short_name}: <Text>{previous.system_label}</Text>
            </span>
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a href={`/${next.slug}`} className="is-next">
            <small>{page.next_step} →</small>
            <span>
              {next.short_name}: <Text>{next.system_label}</Text>
            </span>
          </a>
        )}
      </nav>
    </section>
  );
}

/** One page for every file in content/text/projects/. Sections without content are left out. */
export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/" replace />;

  const gallery = imagesInFolder(`projects/${slug}/gallery`);
  const ideaImage = project.idea_background && imageUrl(project.idea_background);

  return (
    <div className="project-detail">
      <header className="project-hero" style={{ backgroundImage: `url("${imageUrl(project.cover_image)}")` }}>
        <div className="site-width">
          <a className="project-back" href="/projects">
            ← {page.back_link}
          </a>
          <span className={`project-status ${project.ongoing ? "is-ongoing" : "is-past"}`}>
            {project.ongoing ? "Ongoing" : "Past project"}
          </span>
          <h1>{(project.page_title ?? project.title).trim()}</h1>
          <p className="project-tagline">{project.page_tagline ?? project.tagline}</p>
        </div>
      </header>

      <section
        className={ideaImage ? "project-idea has-image" : "project-idea"}
        style={ideaImage && { "--idea-image": `url("${ideaImage}")` }}
      >
        <div className="site-width">
          <h2>The idea</h2>
          <Paragraphs>{project.idea}</Paragraphs>
        </div>
      </section>

      <PlantSection slug={slug} />

      {project.details?.length > 0 && (
        <section className="site-width project-section">
          <h2>{project.details_heading ?? "Details"}</h2>
          <DetailTabs details={project.details} />
        </section>
      )}

      {project.timeline?.length > 0 && (
        <section className="site-width project-section">
          <h2>Project timeline</h2>
          <Timeline milestones={project.timeline} />
        </section>
      )}

      {gallery.length > 0 && (
        <section className="site-width project-section">
          <h2>Gallery</h2>
          <div className="project-gallery">
            {gallery.map((image) => (
              <img key={image} src={image} alt="" loading="lazy" decoding="async" />
            ))}
          </div>
        </section>
      )}

      <section className="project-section project-more">
        <h2 className="site-width">{page.more_projects}</h2>
        <ProjectRow projects={projects.filter((item) => item.slug !== slug)} label={page.more_projects} />
      </section>

      <Footer />
    </div>
  );
}
