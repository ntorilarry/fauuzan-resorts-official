import MainLayout from "@/shared/mainLayout";
import Hero from "./components/hero";
import Overview from "./components/overview";
import Membership from "./components/membership";
import InquiryCta from "../floor-plans/components/inquiry-cta";

const CountryClubPage = () => (
  <MainLayout>
    <Hero />
    <Overview />
    <Membership />
    <InquiryCta />
  </MainLayout>
);

export default CountryClubPage;
