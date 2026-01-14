
import React from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Velvet Matte Lipstick",
    price: "$18",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa",
    desc: "Long-lasting matte finish with rich pigment."
  },
  {
    id: 2,
    name: "Glow Foundation",
    price: "$32",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
    desc: "Lightweight foundation for natural glow."
  },
  {
    id: 3,
    name: "Rose Blush",
    price: "$22",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9",
    desc: "Soft rose shade for a fresh look."
  }
];

export default function App() {
  return (
    <div className="page">
      {/* Hero Section */}
      <section className="hero">
        <h1>Glow Beauty</h1>
        <p>Discover makeup that makes you shine ✨</p>
        <button className="hero-btn">Shop Now</button>
      </section>

      {/* Product Cards */}
      <section className="products">
        <h2>Featured Products</h2>
        <div className="card-grid">
          {products.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="desc">{item.desc}</p>
              <p className="price">{item.price}</p>
              <button className="card-btn">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">© 2026 Glow Beauty</footer>
    </div>
  );
}

