import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Lazy } from "swiper";
import IMAGES from "../../images/images";
import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  IMAGES.team_photo,
  IMAGES.hero_2,
  IMAGES.hero_3,
  IMAGES.hero_4,
  IMAGES.hero_5,
  IMAGES.hero_6,
  IMAGES.hero_7,
  IMAGES.hero_8,
];

function AboutUsSlider() {
  const [swiper, setSwiper] = useState(null);

  useEffect(() => {
    if (!swiper || swiper.destroyed || !("IntersectionObserver" in window)) return;

    const sliderElement = swiper.el;
    if (!(sliderElement instanceof Element)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (swiper.destroyed) return;
      if (entry.isIntersecting) swiper.autoplay.start();
      else swiper.autoplay.stop();
    });
    observer.observe(sliderElement);
    return () => observer.disconnect();
  }, [swiper]);

  return (
    <Swiper
      modules={[Autoplay, EffectFade, Lazy]}
      className="mySwiper"
      onSwiper={setSwiper}
      autoplay={{ delay: 3500, disableOnInteraction: false }}
      preloadImages={false}
      lazy={{ loadPrevNext: true }}
      loop
      effect="fade"
      centeredSlides
    >
      {slides.map((image, index) => (
        <SwiperSlide key={image}>
          {index === 0 ? (
            <img className="sliding-img" src={image} alt="UBC Mars Colony team" />
          ) : (
            <img className="sliding-img swiper-lazy" data-src={image} alt="" />
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default AboutUsSlider;
