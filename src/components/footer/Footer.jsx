// src/components/Footer.jsx
import React from "react";
import {
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiMapPin,
  FiMail,
  FiPhone,
} from "react-icons/fi";

const FooterPage = () => {
  return (
    <footer className="bg-[#0d2417] text-gray-300">
      {/* Newsletter */}
      <div className="bg-[#fbbf24] text-center px-4 py-6 md:py-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Join Our Community for Agricultural Updates Newsletter
        </h2>
        <div className="flex justify-center">
          <input
            type="email"
            placeholder="Your email address"
            className="w-64 md:w-80 px-4 py-2 rounded-l-md focus:outline-none text-gray-800 bg-amber-50 border-black"
          />
          <button className="bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-r-md font-semibold">
            Subscribe
          </button>
        </div>
      </div>

      {/* Footer Main */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 px-6 py-12">
        {/* Brand Info */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <img
              src="/agri_bazar_logo.png"
              alt="Agri Logo"
              className="h-8 w-8 object-contain"
            />
            <span className="text-xl font-bold text-white">Agricko</span>
          </div>
          <p className="text-sm leading-relaxed mb-4">
            Leading sustainable agriculture with innovative solutions for
            efficient, eco-friendly farming practices
          </p>
          <div className="flex space-x-3 mt-4">
            {[FiFacebook, FiTwitter, FiLinkedin, FiFacebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="p-2 border border-gray-500 rounded-full hover:bg-green-700 hover:border-green-700"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Our Link</h3>
          <ul className="space-y-2">
            {["About us", "Contact us", "Products", "Services", "FAQ"].map(
              (item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Address */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Address</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-3">
              <FiMapPin className="mt-1" />
              <span>11 Wall Street, New York, NY</span>
            </li>
            <li className="flex items-start space-x-3">
              <FiMail className="mt-1" />
              <span>Info@validagricor.com</span>
            </li>
            <li className="flex items-start space-x-3">
              <FiPhone className="mt-1" />
              <span>+123 76599854</span>
            </li>
          </ul>
        </div>

        {/* Recent News */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Recent News</h3>
          <div className="space-y-5">
            <a href="#" className="flex space-x-3 group">
              <img
                src="/img/post_img1.jpg"
                alt="News"
                className="w-16 h-16 object-cover rounded"
              />
              <div className="text-sm">
                <p className="text-yellow-400">July 14, 2025</p>
                <p className="group-hover:text-green-400">
                  Current Trends in our new Agriculture Solution
                </p>
              </div>
            </a>
            <a href="#" className="flex space-x-3 group">
              <img
                src="/img/post_img2.jpg"
                alt="News"
                className="w-16 h-16 object-cover rounded"
              />
              <div className="text-sm">
                <p className="text-yellow-400">July 14, 2025</p>
                <p className="group-hover:text-green-400">
                  Recent Developments in New Farming Idea
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-4 px-6 text-center md:flex md:justify-between md:items-center text-sm text-gray-400">
        <p>© 2025 All rights reserved by Pixelfit</p>
        <div className="flex justify-center space-x-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-green-400">
            Privacy Policy
          </a>
          <span className="text-yellow-400">▪</span>
          <a href="#" className="hover:text-green-400">
            Terms & Condition
          </a>
          <span className="text-yellow-400">▪</span>
          <a href="#" className="hover:text-green-400">
            Legal
          </a>
        </div>
      </div>
    </footer>
  );
};

export default FooterPage;
