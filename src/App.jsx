// import { useState } from "react";
import "./App.css";
import Navbar from "./components/navbar/Navbar";
import FooterPage from "./components/footer/Footer";
import OurLatestBlog from "./components/home/OurLatestBlog";
import GetInTouch from "./components/home/GetInTouch";
import OurFreqUs from "./components/home/OurFreqUs";
import Testimonial from "./components/home/Testimonial";
import RecentPosts from "./components/home/RecentPosts";
import OurTeamMember from "./components/home/OurTeamMember";
import LetsNaturalFood from "./components/home/LetsEatNatualFood";
import AboutOurIndustry from "./components/home/AboutOurIndustry";

function App() {
  return (
    <>
      <Navbar />
      <LetsNaturalFood />
      <AboutOurIndustry />
      <OurTeamMember />
      <RecentPosts />
      <Testimonial />
      <OurFreqUs />
      <GetInTouch />
      <OurLatestBlog />
      <FooterPage />
    </>
  );
}

export default App;
