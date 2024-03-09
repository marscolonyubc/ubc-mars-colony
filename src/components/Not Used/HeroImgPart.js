import React from 'react';
import { Swiper, SwiperSlide} from "swiper/react";
import 'swiper/css';
import {Autoplay, EffectFade} from "swiper";
import "./hero-img-styles.css";
import "swiper/css/autoplay";
import "swiper/css/effect-fade";


import IMAGES from '../../images/images.js';
function HeroImgPart() {
    return (
        <>
            <Swiper
                direction={"vertical"}
                modules={[Autoplay, EffectFade]}
                className="mySwiper"
                autoplay={{ delay: 2500,
                            disableOnInteraction: false }}
                loop={true}
                slidesPerView={1.1}
                centeredSlides={true}
                spaceBetween={10}>

                <SwiperSlide>
                    <img src={ IMAGES.hero_1 } alt="hero-img1"/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src={ IMAGES.hero_2 } alt="hero-img2"/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src={ IMAGES.hero_3 } alt="hero-img3"/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src={ IMAGES.hero_4 } alt="hero-img4"/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src={ IMAGES.hero_5 } alt="hero-img5"/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src={ IMAGES.hero_6 } alt="hero-img6"/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src={ IMAGES.hero_7 } alt="hero-img7"/>
                </SwiperSlide>
                <SwiperSlide>
                    <img src={ IMAGES.hero_8 } alt="hero-img8"/>
                </SwiperSlide>

            </Swiper>
        </>
    );
}

export default HeroImgPart;