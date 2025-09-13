import React from "react";
import ProductsPage from "./Products";
import Navbar from "../navbar/Navbar";
import FooterPage from "../footer/Footer";

const MainProductsPage = () => {
  return (
    <div>
      <Navbar />
      <ProductsPage />
      <FooterPage />
    </div>
  );
};

export default MainProductsPage;
