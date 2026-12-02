// Design and images
// Libraries
import Image from "next/image";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay, Navigation } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "./styles.css";
// Components
// Outside data
import { GalleryData } from "@/data/GalleryData";

/////////////////////////////

export default function Gallery2026() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section id="gallery" className="relative margin-y bg-white overflow-hidden">
      <div className="margin-x flex flex-col items-center gap-4 text-center">
        <h2 className="text-4xl max-md:text-3xl font-extrabold tracking-tight text-slate-900">
          The best moments of{" "}
          <span className="relative inline-block">
            2026
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 120 12"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M3 9c20-6 40-6 57-3s40 3 57-3"
                stroke="#fbbf24"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>
        <p className="text-slate-500">Snapped on the day — swipe through.</p>
      </div>

      <div className="relative mt-10">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="h-[480px] w-[480px] max-sm:h-[300px] max-sm:w-[300px] bg-teal-300/25 rounded-full blur-3xl" />
        </div>

        <div
          className="gallery-2026 relative max-w-5xl mx-auto overflow-hidden"
          data-aos="fade-up"
        >
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            coverflowEffect={{
              rotate: 0,
              stretch: -40,
              depth: 140,
              modifier: 1,
              slideShadows: false,
            }}
            pagination={{ clickable: true }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            modules={[EffectCoverflow, Pagination, Autoplay, Navigation]}
            autoplay={{ delay: 2400, disableOnInteraction: false }}
            loop={true}
            className="mySwiper"
          >
            {GalleryData.map((item) => (
              <SwiperSlide key={item.original}>
                <Image
                  src={item.original}
                  width={500}
                  height={500}
                  alt="Preston City Games 2026"
                  className="h-full w-full object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="absolute inset-y-0 left-0 w-24 md:w-40 z-[5] bg-gradient-to-r from-white to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 md:w-40 z-[5] bg-gradient-to-l from-white to-transparent pointer-events-none" />

          <button
            ref={prevRef}
            aria-label="Previous photo"
            className="hidden md:flex absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 z-10 h-12 w-12 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg hover:bg-amber-400 hover:scale-110 my-transition"
          >
            <FaChevronLeft />
          </button>
          <button
            ref={nextRef}
            aria-label="Next photo"
            className="hidden md:flex absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 z-10 h-12 w-12 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg hover:bg-amber-400 hover:scale-110 my-transition"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
