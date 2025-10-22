import React from "react";
import { addToCart } from "../cartLogic";

const menuData = [
  {
    name: "Kapeng Barako",
    price: 120,
    img: "https://i0.wp.com/thefilipinochronicle.com/wp-content/uploads/2022/11/Screenshot-2022-11-07-002616.png?fit=1048%2C678&ssl=1",
    desc: "Strong and bold coffee made from Liberica beans.",
  },
  {
    name: "Kapeng Alamid",
    price: 180,
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjGF9ZEiVT3sO6s8LsJdFUJ25ymDpAkAMaX5b3osM2_eakfRwtFeICqSCIDf3k0tdPCVBAIetrNflEde24XBMqb6t4PVQXifqN9NkdPMm7jHCEEZ4e1PvusBBXQ4GILZhGonYHC7GzkEIE/w1200-h630-p-k-no-nu/alamid%2Bcoffee.jpg",
    desc: "Rare and luxurious coffee made from civet beans.",
  },
  {
    name: "Gulaman Coffee",
    price: 140,
    img: "https://www.foxyfolksy.com/wp-content/uploads/2018/11/coffee-jelly-2.jpg",
    desc: "Iced coffee with sweet gulaman for a refreshing twist.",
  },
  {
    name: "Buko Pandan Latte",
    price: 160,
    img: "https://www.siftandsimmer.com/wp-content/uploads/2023/08/pandan-latte-featured.jpg",
    desc: "Creamy latte infused with buko pandan flavor.",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="menu">
      <h2>Menu</h2>
      <div className="menu-items">
        {menuData.map((item) => (
          <div className="menu-item" key={item.name}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <p className="price">₱{item.price}</p>
            <input type="number" min="1" defaultValue="1" id={`qty-${item.name}`} />
            <button
              className="buy-btn"
              onClick={() => {
                const qty = parseInt(document.getElementById(`qty-${item.name}`).value);
                addToCart(item, qty);
              }}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
