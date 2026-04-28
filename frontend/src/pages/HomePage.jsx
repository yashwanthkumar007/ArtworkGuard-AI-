import { useNavigate } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div className="flex flex-col items-center min-h-[85vh] max-w-6xl mx-auto text-center">

        {/* HERO */}
        <div className="mt-10">
          <h1 className="text-6xl font-bold leading-tight mb-6">
            Automate.
            <br />
            Verify.
            <br />
            Artwork Compliance.
          </h1>

          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            AI-powered system to validate pharmaceutical packaging artwork
            against regulatory guidelines with precision and speed.
          </p>
        </div>

        {/* FEATURE SECTION */}
        <div className="grid grid-cols-3 gap-6 mt-6">

          <div className="bg-white/5 p-6 rounded-xl backdrop-blur-lg border border-white/10">
            <h3 className="text-lg font-semibold mb-2">Automated Validation</h3>
            <p className="text-gray-400 text-sm">
              Instantly analyze packaging artwork for compliance issues.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl backdrop-blur-lg border border-white/10">
            <h3 className="text-lg font-semibold mb-2">Smart Rule Detection</h3>
            <p className="text-gray-400 text-sm">
              AI dynamically checks latest regulatory requirements.
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl backdrop-blur-lg border border-white/10">
            <h3 className="text-lg font-semibold mb-2">Visual Compliance Report</h3>
            <p className="text-gray-400 text-sm">
              Highlight violations directly on packaging designs.
            </p>
          </div>

        </div>

        {/* BOTTOM BUTTON */}
        <div className="mt-10">
          <button
            onClick={() => navigate("/upload")}
            className="bg-cyan-400 text-black px-20 py-5 text-xl rounded-2xl font-semibold hover:scale-110 transition"
          >
            Get Started
          </button>
        </div>

      </div>
    </MainLayout>
  );
}