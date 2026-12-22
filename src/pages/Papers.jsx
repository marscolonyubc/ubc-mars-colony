import papersPage from "../../content/text/papers.yaml";
import Footer from "../components/Footer";
import PageBanner from "../components/PageBanner";
import { Paragraphs } from "../components/Text";
import { imageUrl, pdfUrl } from "../content";
import "./Papers.css";

function Paper({ paper }) {
  return (
    <article className="iac-paper">
      <h3>{paper.title}</h3>
      <div className="iac-paper-body">
        <div className="iac-paper-text">
          <h4>Abstract</h4>
          <Paragraphs>{paper.abstract}</Paragraphs>
          <a className="site-button iac-download" href={pdfUrl(paper.pdf)} download={paper.pdf}>
            Download full paper (PDF)
          </a>
        </div>
        {paper.image && (
          <figure className="iac-paper-figure">
            <img src={imageUrl(paper.image)} alt={paper.caption ?? ""} loading="lazy" decoding="async" />
            {paper.caption && <figcaption>{paper.caption}</figcaption>}
          </figure>
        )}
      </div>
    </article>
  );
}

export default function Papers() {
  return (
    <>
      <main className="interior-page light-theme iac-papers-page">
        <PageBanner title={papersPage.title} toLight />
        <section className="site-width iac-archive section-space" aria-label="Conference papers">
          <div className="iac-archive-intro">
            <Paragraphs>{papersPage.intro}</Paragraphs>
          </div>
          <div className="iac-conference-list">
            {papersPage.conferences.map((conference) => (
              <details className="iac-conference" key={conference.name}>
                <summary>
                  <h2>{conference.name}</h2>
                </summary>
                <div className="iac-paper-list">
                  {conference.papers.map((paper) => (
                    <Paper key={paper.title} paper={paper} />
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
