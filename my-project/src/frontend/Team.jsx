import React from "react";
import Elon from "../assets/Elon.jpg";
import Vceo from "../assets/VCEO.jpg";
import Director from "../assets/Director.jpg";

const Team = () => {
  return (
    <div className="bg-gray-900 text-white py-12 px-5 sm:px-8 md:px-12 lg:px-16">
      {/* Section Heading */}
      <h2 className="text-3xl sm:text-4xl font-semibold italic text-center tracking-widest pt-12 mb-2">
        Our Team
      </h2>
      <div className="w-32 sm:w-40 border-b-2 border-white mx-auto mb-10"></div>

      {/* Team Members Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 place-items-center">
        {/* ====== Member 1 ====== */}
        <div className="border-2 border-white p-1 hover:border-dotted transition duration-300 shadow-lg rounded-md w-full max-w-xs sm:max-w-sm">
          <div className="border-2 border-white hover:border-transparent rounded-md overflow-hidden">
            <img
              src={Elon}
              alt="Elon Musk"
              className="w-full h-72 sm:h-80 object-cover transition-transform duration-300 hover:scale-105"
            />
            <div className="bg-black text-center py-4">
              <h3 className="text-lg sm:text-xl font-semibold italic text-purple-400 pb-2">
                Elon Musk
              </h3>
              <h4 className="text-sm sm:text-base font-semibold italic text-white pb-2 tracking-wider">
                CEO & FOUNDER
              </h4>
              <p className="italic text-red-400 [text-shadow:0px_2px_4px_white] text-sm sm:text-base">
                Web Developer & Programmer
              </p>
            </div>
          </div>
        </div>

        {/* ====== Member 2 ====== */}
        <div className="border-2 border-white p-1 hover:border-dotted transition duration-300 shadow-lg rounded-md w-full max-w-xs sm:max-w-sm">
          <div className="border-2 border-white hover:border-transparent rounded-md overflow-hidden">
            <img
              src={Vceo}
              alt="Vice CEO"
              className="w-full h-72 sm:h-80 object-cover transition-transform duration-300 hover:scale-105"
            />
            <div className="bg-black text-center py-4">
              <h3 className="text-lg sm:text-xl font-semibold italic text-purple-400 pb-2">
                Sarah Johnson
              </h3>
              <h4 className="text-sm sm:text-base font-semibold italic text-white pb-2 tracking-wider">
                VICE CEO
              </h4>
              <p className="italic text-red-400 [text-shadow:0px_2px_4px_white] text-sm sm:text-base">
                Project Manager & Coordinator
              </p>
            </div>
          </div>
        </div>

        {/* ====== Member 3 ====== */}
        <div className="border-2 border-white p-1 hover:border-dotted transition duration-300 shadow-lg rounded-md w-full max-w-xs sm:max-w-sm">
          <div className="border-2 border-white hover:border-transparent rounded-md overflow-hidden">
            <img
              src={Director}
              alt="Director"
              className="w-full h-72 sm:h-80 object-cover transition-transform duration-300 hover:scale-105"
            />
            <div className="bg-black text-center py-4">
              <h3 className="text-lg sm:text-xl font-semibold italic text-purple-400 pb-2">
                David Williams
              </h3>
              <h4 className="text-sm sm:text-base font-semibold italic text-white pb-2 tracking-wider">
                DIRECTOR
              </h4>
              <p className="italic text-red-400 [text-shadow:0px_2px_4px_white] text-sm sm:text-base">
                UI/UX Designer & Analyst
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
