import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import Row from "react-bootstrap/Row";
import Tab from "react-bootstrap/Tab";
import { Navigate, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import { Paragraphs, Text } from "../components/Text";
import { imagesInFolder, imageUrl, projects } from "../content";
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

      <Footer />
    </div>
  );
}
