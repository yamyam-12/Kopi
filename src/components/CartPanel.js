import React, { useState } from "react";
import { cart, renderCart, checkout } from "../cartLogic";

export default function CartPanel(props) {
  const [open, setOpen] = useState(false);

  const update = () => setOpen((n) => n + 1);

  return (
    <>
      <button
        id="floating-cart-btn"
        onClick={() => setOpen(!open)}
        title="View Cart"
      ></button>

      <div className={`floating-cart ${open ? "open" : ""}`}>
        <h2>Your Cart</h2>
        <ul id="cart-items">
          {cart.length === 0 ? (
            <li>Your cart is empty.</li>
          ) : (
            cart.map((item, index) => (
              <li key={index}>
                <img src={item.img} alt={item.name} />
                <span>
                  {item.name} x{item.quantity} - ₱{item.price * item.quantity}
                </span>
                <div className="cart-controls">
                  <button
                    onClick={() => {
                      if (item.quantity > 1) item.quantity--;
                      else cart.splice(index, 1);
                      update();
                    }}
                  >
                    –
                  </button>
                  <button
                    onClick={() => {
                      item.quantity++;
                      update();
                    }}
                  >
                    +
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
        <p id="cart-total">Total: ₱{renderCart()}</p>
        <button id="checkout-btn" onClick={() => checkout(update)}>
          Checkout
        </button>
        <button id="close-cart" onClick={() => setOpen(false)}>
          Close
        </button>
      </div>
    </>
  );
}
