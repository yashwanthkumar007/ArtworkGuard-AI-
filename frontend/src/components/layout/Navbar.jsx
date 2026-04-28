import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 64px" }}>

      {/* LOGO */}
      <div style={{ fontSize: "1.5rem", fontWeight: "bold", letterSpacing: "0.005em", color: "white" }}>
        ArtworkGuard
      </div>

      {/* NAV LINKS */}
      <div style={{ display: "flex", alignItems: "center", gap: "33px", fontSize: "0.975rem", fontWeight: "500" }}>

        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link to="/upload" style={{ color: "white", textDecoration: "none" }}>
          Upload
        </Link>

        <Link to="/report" style={{ color: "white", textDecoration: "none" }}>
          Reports
        </Link>

        <Link to="/history" style={{ color: "white", textDecoration: "none" }}>
          History
        </Link>

      </div>

    </div>
  );
}