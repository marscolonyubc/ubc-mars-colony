import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Lazy } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";

export default function PhotoSlideshow({ images, alt }) {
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
      className="photo-slideshow"
      onSwiper={setSwiper}
      autoplay={{ delay: 3500, disableOnInteraction: false }}
      preloadImages={false}
      lazy={{ loadPrevNext: true }}
      loop
      effect="fade"
      centeredSlides
    >
      {images.map((image, index) => (
        <SwiperSlide key={image}>
          {index === 0 ? (
            <img className="sliding-img" src={image} alt={alt} />
          ) : (
            <img className="sliding-img swiper-lazy" data-src={image} alt="" />
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
