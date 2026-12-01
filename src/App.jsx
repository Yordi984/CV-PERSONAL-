import React from "react";
import Header from "./components/header";
import Banner from "./components/banner";
import Projects from "./components/Projects";
import ExperienceAndContact from "./components/ExperienceAndContact";

export default function App() {
  return (
    <div className="min-h-screen bg-[#060A16] text-white">
      <Header />
      <Banner />
      <Projects />
      <ExperienceAndContact />
    </div>
  );
}
