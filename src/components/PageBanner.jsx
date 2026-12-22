import { imageUrl } from "../content";

export default function PageBanner({ title, toLight = false }) {
  return (
    <header className={toLight ? "page-banner banner-to-light" : "page-banner"}>
      <img src={imageUrl("site/mars-surface.webp")} alt="" fetchpriority="high" />
      <div className="site-width"><h1>{title}</h1></div>
    </header>
  );
}
