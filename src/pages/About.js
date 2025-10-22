import React from "react";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  return (
    <section className="about">
      <h2>About Us</h2>
      <p>
        Welcome to <strong>KAPE?</strong> — your cozy corner for authentic
        Filipino coffee culture. We take pride in serving locally sourced beans
        and comforting drinks made with love.
      </p>

      <button
        className="buy-btn"
        onClick={() => navigate("/terms-and-policy")}
        style={{ marginTop: "1.5rem" }}
      >
        Terms & Policy
      </button>
    </section>
  );
}
