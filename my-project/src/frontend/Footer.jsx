import React from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-6 sm:px-10">
      {/* Grid layout: 3 parts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: About */}
        <div className="space-y-3 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl italic font-semibold text-blue-300 tracking-widest">
            AROOBA RAZA <br /> TECHNICAL
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-justify italic max-w-md mx-auto md:mx-0">
            Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit. Aliquam
            Sapiente Possimus Blanditiis Numquam Nisi Veritatis Sint? Temporibus
            Maxime Inventore Nam, Harum Officiis Itaque Eius, Nobis Numquam
            Minima, Fuga Aspernatur Dicta. Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Quisquam libero dolores eius nam
            accusantium velit dicta? Velit odit, fugit alias nulla adipisci
            eveniet sit error voluptatibus impedit debitis, nesciunt enim.
          </p>
        </div>

        {/* Middle: Projects */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl italic font-semibold text-blue-300 tracking-widest mb-4">
            PROJECTS
          </h2>
          <ul className="space-y-2 text-base sm:text-lg italic">
            <li>• Software Development</li>
            <li>• Web Development</li>
            <li>• Transport Company</li>
            <li>• Shopping Mall</li>
            <li>• 7 Star Hotels</li>
          </ul>
        </div>

        {/* Right: Images */}
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          <img
            src={img1}
            alt="Project 1"
            className="w-full h-24 sm:h-32 object-cover rounded-md"
          />
          <img
            src={img2}
            alt="Project 2"
            className="w-full h-24 sm:h-32 object-cover rounded-md"
          />
          <img
            src={img3}
            alt="Project 3"
            className="w-full h-24 sm:h-32 object-cover rounded-md"
          />
          <img
            src={img4}
            alt="Project 4"
            className="w-full h-24 sm:h-32 object-cover rounded-md"
          />
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="text-center text-sm sm:text-lg italic mt-10 border-t border-gray-700 pt-4">
        Copyright © {new Date().getFullYear()} All Rights Reserved. Design By
        <span className="text-blue-300 pl-2 border-b-2 border-blue-300">
          Arooba Raza
        </span>
      </div>
    </footer>
  );
};

export default Footer;
