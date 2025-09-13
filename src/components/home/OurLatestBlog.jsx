// src/pages/OurLatestBlog.jsx
import React from "react";
import { FiUser, FiMessageSquare, FiArrowUpRight } from "react-icons/fi";

const blogPosts = [
  {
    id: 1,
    title: "Reintroducing Food Production to Urban Environments",
    author: "David Liam",
    comments: 3,
    image: "/img/blog_img1.jpg",
    link: "#",
  },
  {
    id: 2,
    title: "Innovative Irrigation Solutions Shaping Farming's Future",
    author: "David Liam",
    comments: 3,
    image: "/img/blog_img2.jpg",
    link: "#",
  },
  {
    id: 3,
    title: "How Agronomy Connects with Various Scientific Disciplines",
    author: "David Liam",
    comments: 3,
    image: "/img/blog_img3.jpg",
    link: "#",
  },
];

const OurLatestBlog = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center space-x-2 px-3 py-1 border border-gray-300 rounded-full text-yellow-600 text-sm font-medium mb-4">
              <span className="text-yellow-500">🌱</span>
              <span>Our Latest Blog</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
              Recent Posts from Fresh
              <br />
              Agricultural Insights
            </h2>
          </div>
          <a
            href="#"
            className="mt-6 md:mt-0 bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded transition"
          >
            View All Blogs
          </a>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden group"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-5">
                <div className="flex items-center text-gray-500 text-sm space-x-4 mb-3">
                  <span className="flex items-center space-x-1">
                    <FiUser /> <span>{post.author}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <FiMessageSquare /> <span>0{post.comments} Comment</span>
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {post.title}
                </h3>
                <a
                  href={post.link}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-700 text-white hover:bg-green-800 transition"
                >
                  <FiArrowUpRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurLatestBlog;
