import marsBackground from "../../images/mars-bg.webp";

export default function PageBanner({ title, toLight = false }) {
  return (
    <header className={toLight ? "page-banner banner-to-light" : "page-banner"}>
      <img src={marsBackground} alt="" fetchpriority="high" />
      <div className="site-width"><h1>{title}</h1></div>
    </header>
  );
}
