import { Link, useLocation } from "react-router-dom";

export default function NavItem({ to, icon, label }) {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all 
      ${active ? "bg-blue-500/20 text-blue-400" : "hover:bg-white/10"}`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}