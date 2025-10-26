// src/layout/DashboardLayout.jsx
import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router";
import "../styles/dashboardLayout.css";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const session = JSON.parse(localStorage.getItem("ticketapp_session"));
    if (session?.name) setUser(session.name);
  }, []);

  // Close mobile menu whenever the route changes for a cleaner UX
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    localStorage.removeItem("ticketapp_session");
    navigate("/");
  };

  return (
    <>
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="nav-left">
          <h3 className="logo">🎟️ TicketApp</h3>
        </div>
        <div>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        <div id="main-nav" className={`nav-links ${menuOpen ? "show" : ""}`}>
          <NavLink to="/dashboard" end onClick={() => setMenuOpen(false)}>
            Dashboard
          </NavLink>
          <NavLink to="/dashboard/tickets" onClick={() => setMenuOpen(false)}>
            Tickets
          </NavLink>

          <div className="nav-right">
            {user && <span className="username">👤 {user}</span>}
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="dashboard-main">
        <Outlet />
      </main>
    </>
  );
};

export default DashboardLayout;
