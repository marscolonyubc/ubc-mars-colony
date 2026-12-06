import { useEffect, useRef, useState } from "react";
import IMAGES from "../../images/images";

const sponsorLogos = [
  IMAGES.sponsor_1,
  IMAGES.sponsor_2,
  IMAGES.sponsor_3,
  IMAGES.sponsor_4,
  IMAGES.sponsor_5,
  IMAGES.sponsor_6,
  IMAGES.sponsor_7,
  IMAGES.sponsor_8,
  IMAGES.sponsor_9,
  IMAGES.sponsor_10,
  IMAGES.sponsor_11,
];

function SponsorsSlider() {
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
      <div className="sponsors-track" style={{ animationPlayState: visible ? "running" : "paused" }}>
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

export default SponsorsSlider;
