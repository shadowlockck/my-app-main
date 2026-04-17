import { Link } from "react-router-dom";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="w-full min-h-screen flex flex-col bg-[#f5f5f5]">

      {/* HERO */}
      <div className="flex-1 py-20 md:py-[100px] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl md:text-[32px] font-semibold mb-3 md:mb-[10px]">
          Modern Tournament Platform
        </h2>

        <p className="text-gray-400 text-sm md:text-[14px] mb-5 md:mb-[20px]">
          Platform for creating and participating in tournaments
        </p>

        <Link
          to="/tournaments"
          className="px-6 md:px-[25px] py-2.5 md:py-[10px] bg-primary rounded-full text-sm hover:bg-primary-hover transition hover:scale-105"
        >
          Get Started
        </Link>
      </div>

      <Footer />
    </div>
  );
}
