import React, { useState, useEffect } from "react";
import { notificationMessage } from "../cartLogic";

export default function Notification() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      if (notificationMessage.text) {
        setMessage(notificationMessage.text);
        setVisible(true);
        setTimeout(() => {
          setVisible(false);
          notificationMessage.text = "";
        }, 3000);
      }
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="notification" className={visible ? "show" : ""}>
      {message}
    </div>
  );
}
