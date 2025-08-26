import Navbar from "./Navbar";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Hero from "../pages/Hero"; // ✅ Hero only for homepage

export default function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <>
      {/* Navbar always fixed */}
      <Navbar />

      {/* Main Content */}
      <main
        className={`min-h-screen bg-white ${isHome ? "p-0" : "pt-20 px-4 md:px-8"}`}
      >
        {isHome ? <Hero /> : <Outlet />} 
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
