import { useEffect, useRef, useState } from "react";
import { imagesInFolder } from "../content";
import "./SponsorsSlider.css";

const sponsorLogos = imagesInFolder("sponsors");
// Keeps the scrolling speed the same however many logos there are.
const animationDuration = `${sponsorLogos.length * 2.2}s`;

export default function SponsorsSlider() {
  const slider = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(slider.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="container sponsors-slider" ref={slider}>
      <div className="sponsors-track" style={{ animationDuration, animationPlayState: visible ? "running" : "paused" }}>
        {[0, 1].map((copy) => (
          <div className="sponsors-slide" key={copy} aria-hidden="true">
            {sponsorLogos.map((logo) => (
              <img key={logo} src={logo} alt="" loading="lazy" decoding="async" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
