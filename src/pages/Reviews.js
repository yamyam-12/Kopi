import React, { useState } from "react";
import { showNotification } from "../cartLogic";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ name: "", rating: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setReviews([...reviews, form]);
    showNotification(`Thanks ${form.name}, your review has been submitted!`);
    setForm({ name: "", rating: "", message: "" });
  };

  return (
    <section id="reviews" className="reviews">
      <h2>Customer Reviews</h2>
      <div id="reviews-list">
        {reviews.length === 0 ? (
          <p>No reviews yet. Be the first to share your thoughts!</p>
        ) : (
          reviews.map((r, i) => (
            <div key={i} className="review-item">
              <p><strong>{r.name}</strong> - {r.rating}★</p>
              <p>{r.message}</p>
            </div>
          ))
        )}
      </div>

      <form id="review-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <select
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: e.target.value })}
          required
        >
          <option value="" disabled>Rating</option>
          <option value="5">★★★★★</option>
          <option value="4">★★★★</option>
          <option value="3">★★★</option>
          <option value="2">★★</option>
          <option value="1">★</option>
        </select>
        <textarea
          placeholder="Write your review..."
          rows="4"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        ></textarea>
        <button type="submit">Submit Review</button>
      </form>
    </section>
  );
}
