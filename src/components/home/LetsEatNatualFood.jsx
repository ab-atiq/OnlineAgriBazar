import React from "react";
import { FaTruckMonster } from "react-icons/fa6";
import { GiShinyApple } from "react-icons/gi";
import { FaMedal } from "react-icons/fa";
import { FaLeaf } from "react-icons/fa";
const App = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div
        className="relative h-screen bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(/img/hero_img1.jpg)",
        }}
      >
        <div className="text-center mt-20 md:mt-0">
          <span className=" inline-flex items-center space-x-2 px-3 py-1 border border-gray-300  rounded-full text-yellow-600 text-sm font-medium mb-4">
            <span className="text-yellow-500 text-2xl">🌱</span>
            <span className="text-2xl text-white">Let's Eat Natural Food</span>
          </span>
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-2 leading-tight">
            Growing{" "}
            <span className="text-black bg-yellow-400 px-2 py-1 rounded-lg">
              Smarter
            </span>
          </h1>
          <h2 className="text-4xl md:text-6xl font-semibold font-serif mb-8">
            Farming Better
          </h2>
          <div className="flex justify-center space-x-4">
            <button className="bg-green-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-green-700 transition duration-300">
              Discover More
            </button>
            <button className="bg-white text-green-600 font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-gray-200 transition duration-300">
              About Us
            </button>
          </div>
        </div>
        {/* White box with features */}
        <div className="absolute bottom-0 w-full px-4 md:px-12 -mb-16">
          <div className="bg-white p-4 md:p-8 rounded-2xl shadow-xl flex flex-col md:flex-row justify-around items-center space-y-4 md:space-y-0 md:space-x-4">
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-2 shadow-md border-green-500 border-2">
                <FaTruckMonster className="w-8 h-8 text-white" />
              </div>
              <p className="font-semibold text-gray-700 mt-2">
                We're using a new technology
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-2 shadow-md border-green-500 border-2">
                <GiShinyApple className="w-8 h-8 text-white" />
              </div>
              <p className="font-semibold text-gray-700 mt-2">
                Good in smart organic services
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-2 shadow-md border-green-500 border-2">
                <FaMedal className="w-8 h-8 text-white" />
              </div>
              <p className="font-semibold text-gray-700 mt-2">
                Best and high quality standard
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-2 shadow-md border-green-500 border-2">
                <FaLeaf className="w-8 h-8 text-white" />
              </div>
              <p className="font-semibold text-gray-700 mt-2">
                100% Natural healthy product
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
