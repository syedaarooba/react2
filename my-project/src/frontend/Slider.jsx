import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import { motion } from "framer-motion";

const Slider = () => {
  return (
    <div className="relative w-full h-[70vh] sm:h-[80vh] md:h-screen overflow-hidden">
      <Swiper
        modules={[Pagination, Autoplay, Navigation]}
        pagination={{ clickable: true }}
        navigation
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        className="h-full"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <img
            src="/img1.jpg"
            className="w-full h-[70vh] sm:h-[80vh] md:h-screen object-cover"
            alt="Slide 1"
          />
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <img
            src="/img2.jpg"
            className="w-full h-[70vh] sm:h-[80vh] md:h-screen object-cover"
            alt="Slide 2"
          />
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <img
            src="/img3.jpg"
            className="w-full h-[70vh] sm:h-[80vh] md:h-screen object-cover"
            alt="Slide 3"
          />
        </SwiperSlide>
      </Swiper>

      {/* Text Overlay */}
      <motion.div
        className="absolute bottom-10 sm:bottom-16 md:bottom-20 w-full text-center text-white z-10 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-xl sm:text-3xl md:text-5xl font-bold drop-shadow-lg">
          Arooba Raza Technical
        </h1>
        <p className="text-xs sm:text-sm md:text-base mt-2 drop-shadow-md">
          Please Like, Share & Subscribe
        </p>
      </motion.div>

      {/* Overlay Gradient (optional for readability) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-[5]" />
    </div>
  );
};

export default Slider;
