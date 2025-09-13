import React from "react";

const products = [
  {
    name: "Bell Pepper",
    price: 13.0,
    originalPrice: 14.0,
    rating: 4,
    image: "/product/pro1.jpg",
    tag: "-7%",
    tagColor: "bg-yellow-400",
  },
  {
    name: "Free-Range Eggs",
    price: 12.0,
    originalPrice: null,
    rating: 5,
    image: "/product/pro2.jpg",
  },
  {
    name: "Fresh Lettuce",
    price: 5.0,
    originalPrice: null,
    rating: 5,
    image: "/product/pro3.jpg",
  },
  {
    name: "Green Apple",
    price: 15.0,
    originalPrice: null,
    rating: 4,
    image: "/product/pro4.jpg",
    tag: "OUT OF STOCK",
    tagColor: "bg-orange-400",
  },
  {
    name: "Hard White Wheat",
    price: 12.0,
    originalPrice: null,
    rating: 4,
    image: "/product/pro5.jpg",
  },
  {
    name: "Heirloom Tomato",
    price: 19.99,
    originalPrice: null,
    rating: 5,
    image: "/product/pro6.jpg",
  },
];

const ProductCard = ({ product }) => {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "text-yellow-400" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.196 3.689a1 1 0 00.95.691h3.877c.969 0 1.371 1.24.588 1.81l-3.13 2.274a1 1 0 00-.364 1.118l1.196 3.689c.3.921-.755 1.688-1.54 1.118l-3.13-2.274a1 1 0 00-1.176 0l-3.13 2.274c-.784.57-1.84-.197-1.54-1.118l1.196-3.689a1 1 0 00-.364-1.118L2.052 9.117c-.783-.57-.381-1.81.588-1.81h3.877a1 1 0 00.95-.691l1.196-3.689z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center relative">
      {product.tag && (
        <div
          className={`absolute top-2 left-2 ${product.tagColor} text-white text-xs font-semibold px-2 py-1 rounded-full`}
        >
          {product.tag}
        </div>
      )}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-auto rounded-lg mb-4"
      />
      <h3 className="text-lg font-semibold text-gray-800 text-center mb-1">
        {product.name}
      </h3>
      <div className="flex items-center space-x-1 mb-2">
        {renderStars(product.rating)}
      </div>
      <div className="flex items-center space-x-2 mb-4">
        {product.originalPrice && (
          <span className="text-sm text-gray-400 line-through">
            ${product.originalPrice.toFixed(2)}
          </span>
        )}
        <span className="text-lg font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </span>
      </div>
      <button className="bg-yellow-400 text-white font-semibold py-2 px-6 rounded-full flex items-center justify-center space-x-2 hover:bg-yellow-500 transition duration-300">
        <span>Add to cart</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </button>
    </div>
  );
};

const ProductsPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-16 px-4 md:px-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold font-serif text-center text-gray-800 mb-12">
          Our Products
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
