import React from "react";

const ContactUs = () => {
  return (
    <div className="bg-gray-900 py-10 px-5 sm:px-8 md:px-12 lg:px-20">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl text-white font-normal italic text-center tracking-widest pt-10">
        Contact Us
      </h2>
      <div className="w-32 sm:w-52 border-b-2 border-white mx-auto mt-2 mb-10"></div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-5 border border-gray-700 rounded-lg overflow-hidden">
        {/* Left (1/3 Section) */}
        <div className="md:col-span-2 bg-black text-white p-6 flex flex-col justify-center">
          <h3 className="text-yellow-400 text-xl sm:text-2xl font-bold italic mb-4">
            CONTACT US FORM
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-gray-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat
            assumenda voluptates corporis quos praesentium ipsum quod itaque,
            dolores labore facilis soluta modi, perferendis doloremque saepe
            dolorem laudantium velit amet eius. Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Officiis sunt, deleniti quae, mollitia
            harum fugit aut repellendus veritatis unde quis nam fugit quam nihil
            dignissimos eligendi. Ipsum error quod quas?
          </p>
        </div>

        {/* Right (2/3 Section) */}
        <div className="md:col-span-3 bg-white p-6 sm:p-8">
          <form className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1 italic text-sm sm:text-base">
                YOUR NAME:
              </label>
              <input
                type="text"
                className="w-full border border-gray-400 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                placeholder="Enter your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block italic text-gray-700 font-semibold mb-1 text-sm sm:text-base">
                EMAIL ADDRESS:
              </label>
              <input
                type="email"
                className="w-full border border-gray-400 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                placeholder="Enter your email"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1 italic text-sm sm:text-base">
                MESSAGE:
              </label>
              <textarea
                rows="6"
                className="w-full border border-gray-400 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600"
                placeholder="Type your message here..."
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-gray-800 hover:bg-black text-white font-bold px-8 sm:px-10 py-2 rounded-lg border-2 border-black transition-all duration-300 w-full sm:w-auto"
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
