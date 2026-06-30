"use client";

import MainLayout from "@/shared/mainLayout";
import Hero from "./components/hero";
import Features from "./components/features";
import Values from "./components/values";
import Showcase from "./components/showcase";
import Contact from "./components/contact";

const Homepage = () => {
  return (
    <MainLayout>
      <Hero />
      <Features />
      <Values />
      <Showcase />
      <Contact />
    </MainLayout>
  );
};

export default Homepage;
