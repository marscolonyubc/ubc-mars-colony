import React from 'react';
import './hero-page.css';
import logo from '../../images/round-white-logo.png';
import CustomButton from "../Extras/CustomButton.js";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css'

function HeroTitle(props) {
    return (
        <div className='container'>
            <Swiper slidesPerView={1}
                    className='hero-swiper'
                    autoplay={true}
                    >
                <SwiperSlide className='image-hero hero1'></SwiperSlide>
                <SwiperSlide className='image-hero hero2'></SwiperSlide>
                <SwiperSlide className='image-hero'></SwiperSlide>
                <SwiperSlide className='image-hero'></SwiperSlide>
            </Swiper>
            <div className="box">
                <img className='logo' src={logo} alt="Logo"/>
                <div className="text-part">
                    <h1 className='main-title'>UBC Mars Colony</h1>
                    <h3 className='main-description'>An Engineering Student Team</h3>
                    <CustomButton />
                </div>
            </div>
        </div>
    );
}

export default HeroTitle;