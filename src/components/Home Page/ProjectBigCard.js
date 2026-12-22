import "./project-card.css";

export default function ProjectBigCard({ bgImg, desc, link, title, contain, status, ongoing }) {
    return (
        <article className="home-project-card">
            <a href={link}>
                <div className="home-project-media">
                    <img className={contain ? "project-image-contained" : undefined} src={bgImg} alt="" loading="lazy" decoding="async" />
                    {status && (
                        <span className={`home-project-status ${ongoing ? "is-ongoing" : "is-past"}`}>{status}</span>
                    )}
                </div>
                <div className="home-project-copy">
                    <h3>{title}</h3>
                    <p>{desc}</p>
                </div>
            </a>
        </article>
    );
}
