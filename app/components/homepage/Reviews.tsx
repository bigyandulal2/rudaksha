"use client";

import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { VscTriangleRight } from "react-icons/vsc";

const reviews = [
  {
    id: 1,
    text: `"I had been searching for a genuine Nepali Rudraksha for months,
    but most websites felt unreliable. When I ordered from Shree
    Yantra International, I was honestly surprised by the level of
    transparency."`,
    name: "Rohan Mehta",
    location: "Kathmandu",
    image: "/review/lady-review.png",
    rating: 5,
  },
  {
    id: 2,
    text: `"The quality and authenticity exceeded my expectations.
    Customer support was responsive and helpful throughout."`,
    name: "Anita Sharma",
    location: "kathmandu",
    image: "/review/lady-review.png",
    rating: 5,
  },
  {
    id: 3,
    text: `"The quality and authenticity exceeded my expectations.
    Customer support was responsive and helpful throughout."`,
    name: "Anita Sharma",
    location: "kathmandu",
    image: "/review/lady-review.png",
    rating: 5,
  },
  {
    id: 4,
    text: `"The quality and authenticity exceeded my expectations.
    Customer support was responsive and helpful throughout."`,
    name: "Anita Sharma",
    location: "kathmandu",
    image: "/review/lady-review.png",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <div
      className="bg-cover"
      style={{ backgroundImage: "url('/review/facebook-cover.png')" }}
    >
      <section className="section-container py-[100px]">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left content */}
          <div className="max-w-[300px]">
            <button className="btn bg-black text-background-w mb-5">
              Reviews
            </button>

            <h3 className="text-[36px]  tracking-[-2%] leading-[38px] mb-8">
              Customers love our products
            </h3>

            {/* Custom navigation */}
            <div className="flex gap-2">
              <button className="custom-prev w-[47px] h-[47px] rounded-full bg-background-w flex items-center justify-center shadow-sm">
                <MdKeyboardArrowLeft size={30} />
              </button>

              <button className="custom-next w-[47px] h-[47px] rounded-full bg-background-r  text-white flex items-center justify-center shadow-lg">
                <MdKeyboardArrowRight size={30} className="fill-white" />
              </button>
            </div>
          </div>

          {/* Swiper */}
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".custom-prev",
              nextEl: ".custom-next",
            }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
            }}
            className="w-full"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <div className="max-w-[390px]">
                  
                  {/* Card */}
                  <div className="relative bg-white rounded-lg py-[41px] px-[29px]">
                    <p className="line-clamp-4 text-black/75 pb-[50px]">
                      {review.text}
                    </p>

                    {/* Stars */}
                    <div className="flex gap-1">
                      {Array(review.rating)
                        .fill(null)
                        .map((_, i) => (
                          <FaStar
                            key={i}
                            size={18}
                            className="fill-background-star"
                          />
                        ))}
                    </div>

                    {/* Triangle */}
                    <VscTriangleRight size={80} className="fill-white absolute   -left-[24px] -bottom-[38px]"/>
                  </div>

                  {/* Person */}
                  <div className="flex items-center gap-3 px-[29px] py-[10px]">
                    <img
                      src={review.image}
                      className="w-[48px] h-[48px]  rounded-full object-cover"
                      alt={review.name} 
                    />
                    <div>
                      <h3 className="font-medium text-black/90">
                        {review.name}
                      </h3>
                      <span className="text-sm text-black/70">
                        {review.location}
                      </span>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </div>
  );
}
