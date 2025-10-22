import React from "react";

export default function About({ setShowNotFound }) {

  return (
    <section id="about" className="about">
      <h2>About Us</h2>
      <p>
        Welcome to <strong>KAPE?</strong> — your cozy corner for authentic
        Filipino coffee culture. We take pride in serving locally sourced beans
        and comforting drinks made with love.
      </p>
      <button
        className="buy-btn"
        style={{ marginTop: "1.5rem" }}
        onClick={() => {
          // Clear notification before showing modal
          window.notificationMessage && (window.notificationMessage.text = "");
          setShowNotFound && setShowNotFound(true);
        }}
      >
        Terms & Policy
      </button>
    </section>
  );
}
