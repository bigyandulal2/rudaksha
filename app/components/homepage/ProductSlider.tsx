"use client";

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
// import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { MdKeyboardArrowRight,MdKeyboardArrowLeft } from "react-icons/md";
import SectionInfo from '../SectionInfo';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Slide {
  image: string;
  title: string;
}

const slides: Slide[] = [
  { image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?q=80&w=600&auto=format&fit=crop", title: "Slide 1" },
  { image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=600&auto=format&fit=crop", title: "Slide 2" },
  { image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=600&auto=format&fit=crop", title: "Slide 3" },
  { image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=600&auto=format&fit=crop", title: "Slide 4" },
];

const ProductSlider: React.FC = () => {
  return (
    <section className="relative w-full py-16 px-4 bg-white text-center">
      {/* heading */}
      <SectionInfo title='Sacred Siddha Mala' heading='Authentic Rudraksha Siddha Malas' className='pb-[20px]'/>

      <div className="relative max-w-7xl mx-auto">
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          // centeredSlides={true}
          loop={true}
          spaceBetween={24}
          slidesPerView={3}
          coverflowEffect={{
            rotate: 45,
            

            // stretch: 45,
            // depth: 100,
            // modifier: 2.5,
            
          }}
          navigation={{
            nextEl: '.custom-next',
            prevEl: '.custom-prev',
          }}
          modules={[EffectCoverflow, Navigation, Pagination]}
          className="swiper_container py-8"
        >
          {slides.map((slide, index) => (
            <SwiperSlide 
              key={index} 
              className="relative rounded-2xl !bg-transparent"
            >
              <div className="w-full h-[400px] rounded-2xl overflow-hidden  relative ">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full  object-cover"
                  loading={index === 0 ? "eager" : "lazy"} // Load first image faster
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <div className="flex justify-center items-center gap-6 mt-8 z-10 relative pb-[10px]">
          <button className="custom-prev w-14 h-14 rounded-full bg-background-o flex items-center justify-center transition-colors text-gray-800 shadow-sm focus:outline-none">
            <MdKeyboardArrowLeft size={30}  />
          </button>

          <button className="custom-next w-14 h-14 rounded-full bg-[#6e0d0d] hover:bg-[#8a1414] flex items-center justify-center transition-colors text-white shadow-lg focus:outline-none">
            <MdKeyboardArrowRight size={30} className='fill-white' />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductSlider;
