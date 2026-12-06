import marsBackground from "../../images/mars-bg.webp";

export default function PageBanner({ title }) {
  return (
    <header className="page-banner">
      <img src={marsBackground} alt="" fetchpriority="high" />
      <div className="site-width"><h1>{title}</h1></div>
    </header>
  );
}
