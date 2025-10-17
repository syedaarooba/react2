import React from "react";
import { MdCheck } from "react-icons/md";
import { ImCross } from "react-icons/im";

const Services = () => {
  return (
    <div className="bg-gray-900 text-white py-12 px-5 sm:px-8 md:px-12 lg:px-16 pt-24">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl font-semibold italic text-center tracking-widest">
        Our Services
      </h2>
      <div className="w-40 sm:w-60 border-b-2 border-white mx-auto mt-2 mb-10"></div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        {/* ====== CARD 1 ====== */}
        <div className="bg-black rounded-md border border-gray-400 shadow-2xl p-6 sm:p-8 transition-all duration-300 hover:border-dotted hover:border-white hover:shadow-2xl">
          {/* Header */}
          <div className="bg-blue-400 text-white text-xl sm:text-2xl text-center font-semibold italic py-1 rounded-sm mb-8 tracking-widest">
            FREE
          </div>

          {/* Price */}
          <h3 className="text-4xl sm:text-5xl italic text-center font-normal tracking-widest mb-6">
            Price
          </h3>
          <p className="text-center italic text-gray-300 text-2xl sm:text-3xl font-normal tracking-wider mb-8">
            $ 0.00 / Month
          </p>
          <div className="w-48 sm:w-64 border-b border-white mx-auto my-6"></div>

          {/* Description */}
          <p className="max-w-xs sm:max-w-sm mx-auto text-xs sm:text-sm italic text-gray-400 leading-6 mb-8 text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum facere
            maiores cum eligendi incidunt, alias labore optio libero. Saepe in,
            corporis hic placeat enim blanditiis perspiciatis. Veniam nulla,
            nihil numquam alias amet rerum id earum voluptates beatae?
          </p>

          {/* Feature List */}
          <ul className="space-y-4 max-w-xs sm:max-w-sm mx-auto">
            <li className="flex items-center justify-between text-base sm:text-lg">
              <span>Get Information</span>
              <span className="bg-white rounded-full p-1">
                <MdCheck className="text-black text-lg sm:text-xl font-bold" />
              </span>
            </li>
            <li className="flex items-center justify-between text-base sm:text-lg">
              <span>Services</span>
              <ImCross className="text-white text-lg" />
            </li>
            <li className="flex items-center justify-between text-base sm:text-lg">
              <span>Packages</span>
              <ImCross className="text-white text-lg" />
            </li>
          </ul>
        </div>

        {/* ====== CARD 2 ====== */}
        <div className="bg-black rounded-md border border-gray-400 shadow-lg p-6 sm:p-8 transition-all duration-300 hover:border-dotted hover:border-white hover:shadow-2xl">
          <div className="bg-blue-400 text-white text-xl sm:text-2xl text-center font-semibold italic py-1 rounded-sm mb-8 tracking-widest">
            STANDARD
          </div>

          <h3 className="text-4xl sm:text-5xl italic text-center font-normal tracking-widest mb-6">
            Price
          </h3>
          <p className="text-center italic text-gray-300 text-2xl sm:text-3xl font-normal tracking-wider mb-8">
            $ 29.99 / Month
          </p>
          <div className="w-48 sm:w-64 border-b border-white mx-auto my-6"></div>

          <p className="max-w-xs sm:max-w-sm mx-auto text-xs sm:text-sm italic text-gray-400 leading-6 mb-8 text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum facere
            maiores cum eligendi incidunt, alias labore optio libero. Saepe in,
            corporis hic placeat enim blanditiis perspiciatis. Veniam nulla,
            nihil numquam alias amet rerum id earum voluptates beatae?
          </p>

          <ul className="space-y-4 max-w-xs sm:max-w-sm mx-auto">
            <li className="flex items-center justify-between text-base sm:text-lg">
              <span>Get Information</span>
              <span className="bg-white rounded-full p-1 flex items-center justify-center">
                <MdCheck className="text-black text-lg sm:text-xl font-bold" />
              </span>
            </li>
            <li className="flex items-center justify-between text-base sm:text-lg">
              <span>Services</span>
              <span className="bg-white rounded-full p-1 flex items-center justify-center">
                <MdCheck className="text-black text-lg sm:text-xl font-bold" />
              </span>
            </li>
            <li className="flex items-center justify-between text-base sm:text-lg">
              <span>Packages</span>
              <span className="bg-white rounded-full p-1 flex items-center justify-center">
                <MdCheck className="text-black text-lg sm:text-xl font-bold" />
              </span>
            </li>
          </ul>
        </div>

        {/* ====== CARD 3 ====== */}
        <div className="bg-black rounded-md border border-gray-400 shadow-lg p-6 sm:p-8 transition-all duration-300 hover:border-dotted hover:border-white hover:shadow-2xl">
          <div className="bg-blue-400 text-white text-xl sm:text-2xl text-center font-semibold italic py-1 rounded-sm mb-8 tracking-widest">
            PREMIUM
          </div>

          <h3 className="text-4xl sm:text-5xl italic text-center font-normal tracking-widest mb-6">
            Price
          </h3>
          <p className="text-center italic text-gray-300 text-2xl sm:text-3xl font-normal tracking-wider mb-8">
            $ 59.99 / Month
          </p>
          <div className="w-48 sm:w-64 border-b border-white mx-auto my-6"></div>

          <p className="max-w-xs sm:max-w-sm mx-auto text-xs sm:text-sm italic text-gray-400 leading-6 mb-8 text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum facere
            maiores cum eligendi incidunt, alias labore optio libero. Saepe in,
            corporis hic placeat enim blanditiis perspiciatis. Veniam nulla,
            nihil numquam alias amet rerum id earum voluptates beatae?
          </p>

          <ul className="space-y-4 max-w-xs sm:max-w-sm mx-auto">
            <li className="flex items-center justify-between text-base sm:text-lg">
              <span>Get Information</span>
              <span className="bg-white rounded-full p-1 flex items-center justify-center">
                <MdCheck className="text-black text-lg sm:text-xl font-bold" />
              </span>
            </li>
            <li className="flex items-center justify-between text-base sm:text-lg">
              <span>Services</span>
              <span className="bg-white rounded-full p-1 flex items-center justify-center">
                <MdCheck className="text-black text-lg sm:text-xl font-bold" />
              </span>
            </li>
            <li className="flex items-center justify-between text-base sm:text-lg">
              <span>Packages</span>
              <ImCross className="text-white text-lg" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Services;
