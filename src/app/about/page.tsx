import MainLayout from "@/shared/mainLayout";
import Hero from "./components/hero";
import Story from "./components/story";
import Pillars from "./components/pillars";
import Locations from "./components/locations";
import InquiryCta from "../floor-plans/components/inquiry-cta";

const AboutPage = () => (
  <MainLayout>
    <Hero />
    <Story />
    <Pillars />
    <Locations />
    <InquiryCta />
  </MainLayout>
);

export default AboutPage;
