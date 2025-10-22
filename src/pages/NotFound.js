import React from "react";

export default function NotFound({ onClose }) {
  return (
    <div
      className="notfound-overlay"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        className="notfound-modal"
        style={{
          background: "#fff",
          padding: "2rem",
          borderRadius: "8px",
          maxWidth: "480px",
          width: "90%",
          textAlign: "center",
          position: "relative",
        }}
      >
        <button
          className="close-btn"
          onClick={() => onClose && onClose()}
          style={{ position: "absolute", top: "8px", right: "8px" }}
        >
          ✕
        </button>
        <h1>404</h1>
        <h2>Oops! Page Not Found</h2>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <a
          href="#home"
          className="btn"
          onClick={() => {
            // Clear any notifications when going back home
            window.notificationMessage && (window.notificationMessage.text = "");
            // Call the onClose prop to close the modal
            onClose && onClose();
          }}
        >
          Go Back Home
        </a>
      </div>
    </div>
  );
}
