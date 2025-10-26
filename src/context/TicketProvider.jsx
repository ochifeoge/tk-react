import React, { createContext, useState, useEffect } from "react";

export const TicketContext = createContext();

const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState(() => {
    const stored = localStorage.getItem("tickets");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  // CREATE
  const addTicket = (newTicket) => {
    setTickets((prev) => [
      ...prev,
      { id: Date.now(), status: "open", ...newTicket },
    ]);
  };

  // UPDATE
  const updateTicket = (id, updatedData) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === id ? { ...ticket, ...updatedData } : ticket
      )
    );
  };

  // DELETE
  const deleteTicket = (id) => {
    setTickets((prev) => prev.filter((ticket) => ticket.id !== id));
  };

  return (
    <TicketContext.Provider
      value={{ tickets, addTicket, updateTicket, deleteTicket }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export default TicketProvider;
