import "./project-card.css";

export default function ProjectBigCard({ bgImg, desc, link, title, contain }) {
    return (
        <article className="home-project-card">
            <a href={link}>
                <img className={contain ? "project-image-contained" : undefined} src={bgImg} alt="" loading="lazy" decoding="async" />
                <div className="home-project-copy">
                    <h3>{title}</h3>
                    <p>{desc}</p>
                </div>
            </a>
        </article>
    );
}
