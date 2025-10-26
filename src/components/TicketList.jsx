// src/pages/TicketList.jsx
import React, { useContext } from "react";
import { TicketContext } from "../context/TicketProvider";
import { useNavigate } from "react-router";
import "../styles/ticketlist.css";

const TicketList = () => {
  const { tickets, deleteTicket } = useContext(TicketContext);
  const navigate = useNavigate();

  return (
    <section className="ticket-list">
      <header className="ticket-list-header">
        <h2>Manage Tickets</h2>
        <button onClick={() => navigate("/dashboard/tickets/new")}>
          + Add Ticket
        </button>
      </header>

      {tickets.length === 0 ? (
        <p className="empty-state">
          No tickets yet. Click “Add Ticket” to create one.
        </p>
      ) : (
        <div className="ticket-grid">
          {tickets.map((t) => (
            <div key={t.id} className="ticket-card">
              <h3>{t.title}</h3>
              <p>{t.description}</p>
              <span className={`status ${t.status}`}>{t.status}</span>
              <div className="actions">
                <button onClick={() => navigate(`/dashboard/tickets/${t.id}`)}>
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (
                      window.confirm(
                        "Are you sure you want to delete this ticket?"
                      )
                    ) {
                      deleteTicket(t.id);
                    }
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default TicketList;
