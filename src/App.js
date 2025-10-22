import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartPanel from "./components/CartPanel";
import Notification from "./components/Notification";
import { notificationMessage } from "./cartLogic";
import "./style.css";


import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  const [showNotFound, setShowNotFound] = useState(false);

  return (
    <>
      <Header />
      <main>
        {/* Render all sections sequentially to form a single-page app */}
        <Home />
        {/* pass setter so About can open the Terms & Policy (NotFound) modal */}
        <About setShowNotFound={setShowNotFound} />
        <Menu />
        <Reviews />
        <Contact />
      </main>
      {/* Render NotFound only when requested (as a modal overlay) */}
      {showNotFound && <NotFound onClose={() => {
        setShowNotFound(false);
        // Clear any notifications when closing
        notificationMessage.text = "";
      }} />}
      <CartPanel />
      <Notification />
      <Footer />
    </>
  );
}

export default App;
