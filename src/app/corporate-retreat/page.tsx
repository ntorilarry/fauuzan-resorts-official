import MainLayout from "@/shared/mainLayout";
import Hero from "./components/hero";
import Detail from "./components/detail";
import Gallery from "./components/gallery";
import InquiryCta from "../floor-plans/components/inquiry-cta";

const CorporateRetreatPage = () => (
  <MainLayout>
    <Hero />
    <Detail />
    <Gallery />
    <InquiryCta />
  </MainLayout>
);

export default CorporateRetreatPage;
