import React, { useState } from "react";
import {
  FaRegQuestionCircle,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";

export default function OurFreqUs() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Explore answers to common agriculture ?",
      answer:
        "Explore answers to common agriculture questions, covering farming practices, sustainability, and crop management.",
    },
    {
      question: "How do I get started with your services?",
      answer:
        "Getting started is easy! Simply contact us through the form on our 'Get in Touch' page, or give us a call. Our team will guide you through the initial steps and help you select the best services for your needs.",
    },
    {
      question: "How can I access your agricultural technologies?",
      answer:
        "Our technologies are available through various service packages. We provide a platform for monitoring, data analysis, and decision support tools. Contact us for a demonstration and to discuss a subscription plan that fits your farm's requirements.",
    },
    {
      question: "How do you ensure sustainable farming practices?",
      answer:
        "We are committed to sustainability. Our methods focus on reducing water usage, minimizing chemical inputs, and promoting soil health. We use data-driven insights to optimize resource allocation and ensure long-term environmental and economic viability for our partners.",
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-stone-50 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-center">
        {/* Left Section - FAQs */}
        <div className="order-2 md:order-1">
          <span className="inline-flex items-center space-x-2 px-3 py-1 border border-gray-300 rounded-full text-yellow-600 text-sm font-medium mb-4">
            <FaRegQuestionCircle className="text-xl" />
            <span>Our FAQ Us</span>
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-8">
            Frequently Asked <br /> Questions Agriculture?
          </h1>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`transition-all duration-300 rounded-xl cursor-pointer ${
                  openIndex === index
                    ? "bg-green-700 text-white shadow-xl"
                    : "bg-white shadow-md"
                }`}
              >
                <div
                  className="flex items-center justify-between p-6"
                  onClick={() => handleToggle(index)}
                >
                  <div className="flex items-center space-x-4">
                    {openIndex === index ? (
                      <FaChevronDown className="flex-shrink-0 text-lg" />
                    ) : (
                      <FaChevronRight className="flex-shrink-0 text-lg" />
                    )}
                    <span className="font-semibold text-lg">
                      {faq.question}
                    </span>
                  </div>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <p className="p-6 pt-0 text-gray-200">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="order-1 md:order-2 rounded-2xl overflow-hidden shadow-lg">
          <img
            src="/img/faq_img1.jpg"
            alt="A person tending to crops in an agricultural field."
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
}
