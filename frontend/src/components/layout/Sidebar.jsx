import GlassCard from "../ui/GlassCard";
import NavItem from "../ui/NavItem";

import DashboardIcon from "@mui/icons-material/Dashboard";
import UploadIcon from "@mui/icons-material/UploadFile";
import AssessmentIcon from "@mui/icons-material/Assessment";
import HistoryIcon from "@mui/icons-material/History";

export default function Sidebar() {
  return (
    <div className="w-64 h-full p-4">
      <GlassCard className="h-full p-4 flex flex-col">

        <div className="text-xl font-semibold mb-6">
          ArtworkGuard
        </div>

        <div className="flex flex-col gap-2">
          <NavItem to="/" icon={<DashboardIcon />} label="Dashboard" />
          <NavItem to="/upload" icon={<UploadIcon />} label="Upload" />
          <NavItem to="/report" icon={<AssessmentIcon />} label="Report" />
          <NavItem to="/history" icon={<HistoryIcon />} label="History" />
        </div>

      </GlassCard>
    </div>
  );
}