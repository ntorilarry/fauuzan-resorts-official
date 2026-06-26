"use client";

import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-[#F3EEE7]">{children}</div>
      <Footer />
    </div>
  );
};

export default MainLayout;
