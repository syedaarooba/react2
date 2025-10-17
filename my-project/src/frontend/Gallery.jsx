import React from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";
import img8 from "../assets/img8.jpg";
import img9 from "../assets/img9.jpg";

const Gallery = () => {
  return (
    <div className="bg-black px-5 sm:px-8 md:px-12 lg:px-16 pb-16">
      {/* Heading */}
      <div>
        <h2 className="text-3xl sm:text-4xl font-semibold mb-2 italic text-white text-center tracking-widest pt-16">
          Image Gallery
        </h2>
        <div className="w-40 sm:w-60 border-b-2 border-white mb-10 mx-auto"></div>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center">
        {[img1, img2, img3, img4, img5, img6, img7, img8, img9].map(
          (image, index) => (
            <div key={index} className="w-full flex justify-center">
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="rounded-lg brightness-50 hover:scale-105 hover:brightness-100 transition-transform duration-300 w-full sm:w-80 h-48 sm:h-56 object-cover"
              />
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Gallery;
