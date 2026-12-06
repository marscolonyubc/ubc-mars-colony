export default function FeaturedProject({ Title, Subtitle, desc, ImageLink, link, ongoing, contain }) {
  return (
    <article className="project-list-item">
      <a className="project-list-photo" href={link} aria-label={Title}>
        <img className={contain ? "project-image-contained" : undefined} loading="lazy" decoding="async" alt="" src={ImageLink} />
      </a>
      <div className="project-list-copy">
        <p className="project-list-status">{ongoing ? "Ongoing" : "Past project"}</p>
        <h2>{Title}</h2>
        <p className="project-list-subtitle">{Subtitle}</p>
        <p>{desc}</p>
        <a className="text-link" href={link} aria-label={`Learn more about ${Title}`}>
          Learn more
        </a>
      </div>
    </article>
  );
}
