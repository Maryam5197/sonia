import React from "react";

const HomePage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "42px" }}>📱 Welcome to MobileMart</h1>

      <img
        src="/mobiles.jpg"
        alt="Latest Smartphones"
        width={400}
        style={{
          marginTop: "20px",
          borderRadius: "10px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
        }}
      />

      <section style={{ marginTop: "30px" }}>
        <h2>🌟 Our Vision</h2>
        <p style={{ fontSize: "18px" }}>
          At MobileMart, we bring you the latest smartphones, gadgets, and 
          accessories from top brands around the world. Our mission is to 
          make technology accessible and affordable for everyone.
        </p>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>🛒 Popular Categories</h2>
        <ul style={{ fontSize: "18px" }}>
          <li>Apple iPhones</li>
          <li>Samsung Galaxy Series</li>
          <li>Budget Android Phones</li>
          <li>5G Smartphones</li>
          <li>Smart Watches & Accessories</li>
        </ul>
      </section>
    </div>
  );
};

export default HomePage;
