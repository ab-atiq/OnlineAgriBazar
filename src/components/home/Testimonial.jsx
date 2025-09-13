import React, { useState } from "react";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { BiSolidQuoteLeft, BiSolidQuoteRight } from "react-icons/bi";

export default function Testimonial() {
  const testimonials = [
    {
      text: "Our farm's yield has increased significantly since we started using their services. The technology is easy to use and the support is excellent. Highly recommend!",
      author: "Mr. David Liam",
      role: "Farmer",
      image: "/img/blog_img1.jpg",
    },
    {
      text: "The website has a clean and appealing design that effectively reflects the agricultural theme. The use of natural colors and high-quality images enhances the site's visual appeal. Consider incorporating more images or videos of farmers at work to create a stronger connection with the audience.",
      author: "Sarah Johnson",
      role: "Agricultural Consultant",
      image: "/img/blog_img2.jpg",
    },
    {
      text: "We were able to optimize our irrigation schedule and reduce water waste thanks to the insights from their platform. A truly valuable tool for modern farming.",
      author: "Michael Chen",
      role: "Rancher",
      image: "/img/testimonial_img1.jpg",
    },
    {
      text: "Excellent support and very knowledgeable team. They helped us improve our crop management practices and we saw a direct increase in our harvest.",
      author: "Emily White",
      role: "Horticulturist",
      image: "/img/testimonial_img1.jpg",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const nextReview = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="bg-white py-12 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* <div className="flex justify-center items-center space-x-2 text-yellow-500 font-medium mb-4">
          <FaStar className="text-xl" />
          <span>Testimonials</span>
        </div> */}
        <div className="flex justify-center items-center space-x-2 text-yellow-500 font-medium mb-4">
          <span className=" inline-flex items-center space-x-2 px-3 py-1 border border-gray-300 rounded-full text-yellow-600 text-sm font-medium mb-4">
            <span className="text-yellow-500 text-2xl">🌱</span>
            <span className="text-2xl">Testimonials</span>
          </span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold mb-12">
          Real Customer Feedback from <br /> Our Products
        </h1>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="flex-shrink-0 w-full px-4">
                <div className="flex flex-col md:flex-row bg-stone-100 rounded-2xl shadow-xl p-8 items-center md:items-start text-left">
                  <div className="w-full md:w-1/2 p-4 flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="text-2xl text-gray-500 mb-4">
                      <BiSolidQuoteLeft />
                    </div>
                    <p className="text-lg text-gray-700 mb-6 italic">
                      {testimonial.text}
                    </p>
                    <div className="text-2xl text-gray-500 self-end">
                      <BiSolidQuoteRight />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 p-4 flex flex-col items-center md:items-start text-center md:text-left md:border-l-2 md:border-gray-200 md:pl-8">
                    <img
                      src={testimonial.image}
                      alt={`Profile of ${testimonial.author}`}
                      className="w-24 h-24 rounded-full object-cover mb-4"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://placehold.co/96x96?text=User";
                      }}
                    />
                    <div className="text-yellow-500 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="inline-block" />
                      ))}
                    </div>
                    <p className="font-semibold text-xl">
                      {testimonial.author}
                    </p>
                    <p className="text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={prevReview}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-200 transition-colors"
          >
            <FaChevronLeft className="text-lg" />
          </button>
          <button
            onClick={nextReview}
            className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-200 transition-colors"
          >
            <FaChevronRight className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
}
