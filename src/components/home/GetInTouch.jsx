import React from "react";
import { LuMailOpen } from "react-icons/lu";

export default function GetInTouch() {
  return (
    <div className="bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-center">
        {/* Left Section */}
        <div className="order-2 md:order-1">
          {/* <div className="flex items-center space-x-2 text-green-700 font-medium mb-4 bg-gray-100 border border-gray-300 rounded-md p-4">
            <LuMailOpen className="text-xl" />
            <span>Get in Touch</span>
          </div> */}
          <span className="inline-flex items-center space-x-2 px-3 py-1 border border-gray-300 rounded-full text-yellow-600 text-sm font-medium mb-4">
            <span className="text-yellow-500">🌱</span>
            <span>Get in Touch</span>
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Need Organic Products? <br className="hidden md:block" /> Contact Us
            Now.
          </h1>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/img/contact_img1.jpg"
              alt="A woman harvesting fresh organic tomatoes in a greenhouse."
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="order-1 md:order-2 bg-stone-100 p-8 md:p-12 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-2">Contract From</h2>
          <p className="text-gray-600 mb-8">
            Reach out anytime — we're here to help with your organic food needs.
          </p>
          <form className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-gray-700 font-medium mb-1"
              >
                Your Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 rounded-xl border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                placeholder="Your Name*"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 font-medium mb-1"
                >
                  Your email<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 rounded-xl border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                  placeholder="Your Email*"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block text-gray-700 font-medium mb-1"
                >
                  Subject<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 rounded-xl border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                  placeholder="Enter subject"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-gray-700 font-medium mb-1"
              >
                Your message<span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                className="w-full px-4 py-3 rounded-xl border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                placeholder="Write message"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-green-700 text-white font-semibold py-3 px-6 rounded-xl hover:bg-green-800 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
