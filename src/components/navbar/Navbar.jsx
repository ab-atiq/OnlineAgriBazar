// src/components/Navbar.jsx
import React, { useState } from "react";
import { FiSearch, FiShoppingBag } from "react-icons/fi";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const menus = [
    {
      title: "Home",
      items: ["Home 1", "Home 2"],
    },
    {
      title: "Service",
      items: ["Service 1", "Service 2"],
    },
    {
      title: "Projects",
      items: ["Project Grid", "Project Full Width", "Project Details"],
    },
    {
      title: "Pages",
      items: ["About", "Contact"],
    },
    {
      title: "Shop",
      items: ["Products", "Cart", "Checkout"],
    },
    {
      title: "Blogs",
      items: ["Blog Grid", "Blog Details"],
    },
  ];

  return (
    <nav className="w-full bg-white shadow-sm relative z-50">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <NavLink to="/">
          <div className="flex items-center space-x-2">
            <img
              src="/agri_bazar_logo.png"
              alt="Agri Bazar"
              className="h-8 w-8 object-contain"
            />
            <span className="text-xl font-bold text-gray-800">Agri Bazar</span>
          </div>
        </NavLink>

        {/* Center Menu */}
        <ul className="hidden lg:flex items-center space-x-6">
          {/* Product button  */}
          {/* <li className="text-gray-800 hover:text-green-600 font-medium">
            Products
          </li> */}
          <NavLink to="/products">
            <li className="text-gray-800 hover:text-green-600 font-medium">
              Products
            </li>
          </NavLink>
          {menus.map((menu, idx) => (
            <li
              key={idx}
              className="relative group"
              onMouseEnter={() => setOpenMenu(idx)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center text-gray-800 hover:text-green-600 font-medium">
                {menu.title}
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown */}
              {openMenu === idx && (
                <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-100 rounded-md shadow-lg py-2">
                  {menu.items.map((item, i) => (
                    <a
                      key={i}
                      href="#"
                      className="block px-4 py-2 text-gray-700 hover:bg-green-100 hover:text-green-700"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Right Icons + Button */}
        <div className="flex items-center space-x-4">
          <button className="text-gray-800 hover:text-green-600">
            <FiSearch size={22} />
          </button>
          <button className="text-gray-800 hover:text-green-600">
            <FiShoppingBag size={22} />
          </button>
          <a
            href="#"
            className="bg-green-700 hover:bg-green-800 text-white font-semibold px-4 py-2 rounded"
          >
            Get A Quote
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
