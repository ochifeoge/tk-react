// src/pages/Dashboard.jsx
import React, { useContext } from "react";
import { TicketContext } from "../context/TicketProvider";
import { useNavigate } from "react-router";
import "../styles/dashboard.css";

const Dashboard = () => {
  const { tickets } = useContext(TicketContext);
  const navigate = useNavigate();

  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "open").length;
  const inProgress = tickets.filter((t) => t.status === "in_progress").length;
  const closed = tickets.filter((t) => t.status === "closed").length;

  return (
    <section className="dashboard">
      <div className="stats-grid">
        <Card title="Total Tickets" value={total} color="#1e293b" />
        <Card title="Open" value={open} color="#22c55e" />
        <Card title="In Progress" value={inProgress} color="#f59e0b" />
        <Card title="Closed" value={closed} color="#9ca3af" />
      </div>

      <div className="manage-section">
        <h2>Your Recent Tickets</h2>
        <p>Quick view of your most recent tickets below.</p>
        <button
          className="manage-btn"
          onClick={() => navigate("/dashboard/tickets")}
        >
          Manage Tickets
        </button>
      </div>
    </section>
  );
};

const Card = ({ title, value, color }) => (
  <div className="stat-card" style={{ borderTop: `5px solid ${color}` }}>
    <h3 style={{ color }}>{title}</h3>
    <p>{value}</p>
  </div>
);

export default Dashboard;
