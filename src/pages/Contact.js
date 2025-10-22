import React, { useState } from "react";
import { showNotification } from "../cartLogic";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showNotification(
      `Thank you, ${form.name}! Your reservation for ${form.guests} on ${form.date} at ${form.time} has been received.`
    );
    alert(`Reservation Confirmed!
Name: ${form.name}
Date: ${form.date}
Time: ${form.time}
Guests: ${form.guests}`);
    setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "" });
  };

  return (
    <section id="contact" className="reservations">
      <h2>Table Reservations</h2>
      <form id="reservation-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="tel"
          placeholder="Your Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
        />
        <input
          type="time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Number of Guests"
          min="1"
          value={form.guests}
          onChange={(e) => setForm({ ...form, guests: e.target.value })}
          required
        />
        <button type="submit">Reserve Now</button>
      </form>
    </section>
  );
}
