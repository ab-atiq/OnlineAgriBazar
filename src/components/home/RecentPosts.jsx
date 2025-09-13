import React from "react";

export default function RecentPosts() {
  const videoUrl = "https://youtu.be/IrMBIgoy7Ro?si=oToInsdM2zAHl_OO"; // Replace with your YouTube video ID

  return (
    <div className="bg-green-800 text-white py-24 px-6 relative overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/img/small_tree_bg.jpg"
          alt="Agricultural field"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between">
        {/* Left Section - Text and Button */}
        <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
          <span className="inline-flex items-center space-x-2 px-3 py-1 border border-gray-300  rounded-full bg-yellow-600 text-sm font-medium mb-4">
            <span className="text-yellow-500">🌱</span>
            <span>Our Latest Blog</span>
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Recent Posts from Fresh <br className="hidden lg:inline" />{" "}
            Agricultural Insights
          </h1>
          <p className="text-lg text-gray-200 mb-8 max-w-xl mx-auto lg:mx-0">
            Explore our cutting-edge agricultural innovations through this video
            showcasing sustainable practices and advanced technologies for a
            greener future.
          </p>
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-colors inline-block"
          >
            Discover More Video
          </a>
        </div>

        {/* Right Section - Video Placeholder */}
        <div className="relative w-full lg:w-1/2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md h-64 lg:h-80 bg-gray-900 rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 flex items-center justify-center">
              <a
                href="https://youtu.be/IrMBIgoy7Ro?si=oToInsdM2zAHl_OO"
                target="_blank"
                rel="noopener noreferrer"
                className="w-20 h-20 rounded-full bg-white bg-opacity-30 flex items-center justify-center cursor-pointer hover:bg-opacity-40 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    className="w-8 h-8 fill-current text-green-700 ml-1"
                  >
                    <path d="M128 448V64L384 256 128 448z" />
                  </svg>
                </div>
              </a>
            </div>
            <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
