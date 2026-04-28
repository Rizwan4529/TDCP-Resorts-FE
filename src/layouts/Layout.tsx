import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import ResortDetailsNavbar from "@/components/common/ResortDetailsNavbar";

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isResortDetails = location.pathname.startsWith("/resort/");

  return (
    <div className="min-h-screen">
      {isResortDetails ? <ResortDetailsNavbar /> : <Navbar />}

      <main>{children}</main>
      <Footer />
    </div>
  );
}
