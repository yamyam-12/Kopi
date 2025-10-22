import React, { useState } from "react";
import { showNotification } from "../cartLogic";

export default function Footer() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    showNotification(`Thank you, ${form.name}! Your message has been sent.`);
    alert(`Message sent! We’ll get back to you soon, ${form.name}.`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <footer className="footer-contact">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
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
        <textarea
          placeholder="Your Message"
          rows="4"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        ></textarea>
        <button type="submit">Send</button>
      </form>
      <p className="footer-note">© 2025 Your Coffee Shop. All rights reserved.</p>
    </footer>
  );
}
