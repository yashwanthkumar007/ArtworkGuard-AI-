import MainLayout from "../components/layout/MainLayout";
import { useLocation } from "react-router-dom";

export default function ReportPage() {
  const location = useLocation();
  const data = location.state;

  return (
    <MainLayout>

      <div className="grid grid-cols-3 gap-4 h-full">

        <div className="col-span-2 bg-white/5 rounded-xl p-4">
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>

        <div className="bg-white/5 rounded-xl p-4">
          Violations will come here
        </div>

      </div>

    </MainLayout>
  );
}