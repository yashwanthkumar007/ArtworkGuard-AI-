import Navbar from "./Navbar";
import bgImage from "../../assets/bg-1.jpg";

export default function MainLayout({ children }) {
  return (
    <div
      className="min-h-screen text-white bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617]/90 via-[#020617]/80 to-[#020617]/95"></div>

      {/* CONTENT */}
      <div className="relative flex flex-col min-h-screen">

        {/* NAVBAR */}
        <div className="w-full border-b border-white/10">
          <Navbar />
        </div>

        {/* PAGE CONTENT */}
        <div className="flex-1 w-full">
          <div className="max-w-6xl mx-auto px-6 py-10">
            {children}
          </div>
        </div>

      </div>
    </div>
  );
}