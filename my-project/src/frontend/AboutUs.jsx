import React from 'react'
import company from '../assets/company.jpg'

const AboutUs = () => {
  return (
    <div className="bg-black px-5 sm:px-8 md:px-10 py-10 md:py-16 h-full">
      {/* Heading */}
      <div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-2 italic text-white text-center pt-10 md:pt-14 tracking-widest">
          About Us
        </h2>
        <div className="w-44 sm:w-40 border-b-2 border-white mb-8 mx-auto"></div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10 mt-6">
        {/* Image */}
        <div className="w-full md:w-1/3">
          <img
            src={company}
            alt="Company"
            className="w-full h-56 sm:h-64 md:h-80 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Text */}
        <div className="w-full md:w-2/3">
          <p className="text-white text-justify leading-relaxed text-sm sm:text-base md:text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis a
            deserunt architecto maxime quae atque! Nisi nemo, ex reprehenderit
            quisquam eos accusamus quod! Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Similique unde iure eos impedit illum voluptate,
            beatae molestiae consequuntur fugiat id, reiciendis nam voluptatem
            doloribus hic necessitatibus, libero officia quidem quod.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
