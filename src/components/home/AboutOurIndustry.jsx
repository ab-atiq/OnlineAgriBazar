import React from "react";

const AboutOurIndustry = () => {
  return (
    <div className="min-h-screen bg-gray-100 pt-30 pb-8 px-4 md:px-8">
      <div className="container mx-auto max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
        {/* Left Section: Image and Experience Badge */}
        <div className="relative w-full lg:w-1/2 flex items-center justify-center p-4 lg:p-8">
          <div className="relative rounded-3xl overflow-hidden shadow-lg w-full h-auto">
            <img
              src="/img/about_img1.jpg"
              alt="A smiling farmer holding a plant pot"
              className="w-full h-full object-cover"
            />
            {/* 5 Years Working Experience Badge */}
            <div className="absolute top-8 left-8 bg-green-700 text-white rounded-lg p-4 shadow-lg text-center">
              <span className="block text-3xl font-bold font-serif">
                5 Years
              </span>
              <span className="block text-sm font-semibold">
                Working Experience
              </span>
            </div>
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-24 h-24 rounded-full bg-white/30 flex items-center justify-center cursor-pointer">
                <svg
                  className="w-16 h-16 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section: Content and Features */}
        <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
          <div className="flex justify-center items-center space-x-2 text-yellow-500 font-medium mb-4">
            <span className=" inline-flex items-center space-x-2 px-3 py-1 border border-gray-300 rounded-full text-yellow-600 text-sm font-medium mb-4">
              <span className="text-yellow-500 text-2xl">🌱</span>
              <span className="text-2xl">About Our Industry</span>
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-gray-800 mb-4">
            Pioneering Innovations in the Global Agriculture
          </h2>
          <p className="text-gray-600 mb-6">
            Discover sustainable farming methods and technology innovations that
            boost productivity while protecting the environment for a healthier.
          </p>

          <div className="space-y-6">
            {/* Feature 1 */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.59 1.59a.75.75 0 1 0 1.06 1.06l1.59-1.59ZM3 12a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12ZM14.209 18.209a.75.75 0 1 0 1.06-1.06l-1.59-1.59a.75.75 0 0 0-1.06 1.06l1.59 1.59ZM12 18a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V18a.75.75 0 0 1 .75-.75ZM4.94 17.708a.75.75 0 0 0 1.06-1.06l-1.59-1.59a.75.75 0 0 0-1.06 1.06l1.59 1.59Z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  100% Quality Product
                </h3>
                <p className="text-gray-600">
                  Delivering premium products with uncompromised quality
                  ensuring customer satisfaction and trust in every.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.59 1.59a.75.75 0 1 0 1.06 1.06l1.59-1.59ZM3 12a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12ZM14.209 18.209a.75.75 0 1 0 1.06-1.06l-1.59-1.59a.75.75 0 0 0-1.06 1.06l1.59 1.59ZM12 18a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V18a.75.75 0 0 1 .75-.75ZM4.94 17.708a.75.75 0 0 0 1.06-1.06l-1.59-1.59a.75.75 0 0 0-1.06 1.06l1.59 1.59Z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  Get Professional Advice
                </h3>
                <p className="text-gray-600">
                  Discover sustainable farming methods and technology
                  innovations that boost productivity while.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4 mt-8">
            <button className="bg-green-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-green-800 transition duration-300">
              Discover More
            </button>
            <div className="flex items-center space-x-2 text-gray-800">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-green-700"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 4h10c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm0 2v12h10V6H7zm4 10h2v1h-2v-1z" />
                  <path d="M12 15a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
                </svg>
              </div>
              <span className="font-bold">01(232)775-846</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutOurIndustry;
