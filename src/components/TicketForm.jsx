import React, { useState, useEffect, useContext } from "react";
import { TicketContext } from "../context/TicketProvider";
import "../styles/ticketForm.css";

const initialForm = { title: "", description: "", status: "open" };

const TicketForm = ({ editTicket = null, onSave = () => {} }) => {
  const { addTicket, updateTicket } = useContext(TicketContext);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editTicket) {
      setForm({
        title: editTicket.title || "",
        description: editTicket.description || "",
        status: editTicket.status || "open",
        id: editTicket.id,
      });
      setErrors({});
    } else {
      setForm(initialForm);
      setErrors({});
    }
  }, [editTicket]);

  const validate = () => {
    const e = {};
    if (!form.title.trim() || form.title.trim().length < 3) {
      e.title = "Title is required (min 3 characters).";
    }
    if (
      !form.status ||
      !["open", "in_progress", "closed"].includes(form.status)
    ) {
      e.status = "Status must be open, in_progress, or closed.";
    }
    if (form.description.length > 1000) {
      e.description = "Description too long (max 1000 characters).";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
    };

    if (editTicket && editTicket.id) {
      updateTicket(editTicket.id, { ...payload, id: editTicket.id });
      onSave();
    } else {
      addTicket(payload);
      setForm(initialForm);
    }

    setTimeout(() => setIsSubmitting(false), 500);
  };

  return (
    <form
      className="ticket-form"
      onSubmit={handleSubmit}
      noValidate
      aria-live="polite"
    >
      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          className="ticket-input"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="Short descriptive title"
          aria-required="true"
          aria-invalid={!!errors.title}
        />
        {errors.title && <div className="error-message">{errors.title}</div>}
      </div>

      <div>
        <label htmlFor="description">
          Description{" "}
          <span style={{ fontWeight: 400, color: "#64748b" }}>(optional)</span>
        </label>
        <textarea
          id="description"
          name="description"
          className="ticket-textarea"
          value={form.description}
          onChange={handleChange}
          placeholder="Explain the issue or details..."
        />
        {errors.description && (
          <div className="error-message">{errors.description}</div>
        )}
      </div>

      <div>
        <label htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          className="ticket-select"
          value={form.status}
          onChange={handleChange}
        >
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
        {errors.status && <div className="error-message">{errors.status}</div>}
      </div>

      <div>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? editTicket
              ? "Updating..."
              : "Adding..."
            : editTicket
            ? "Update Ticket"
            : "Add Ticket"}
        </button>
      </div>
    </form>
  );
};

export default TicketForm;
