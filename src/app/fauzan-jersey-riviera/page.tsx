import MainLayout from "@/shared/mainLayout";
import Hero from "./components/hero";
import Overview from "./components/overview";
import Gallery from "./components/gallery";
import InquiryCta from "../floor-plans/components/inquiry-cta";

const JerseyRivieraPage = () => (
  <MainLayout>
    <Hero />
    <Overview />
    <Gallery />
    <InquiryCta />
  </MainLayout>
);

export default JerseyRivieraPage;
