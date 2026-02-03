import React from "react";
import { FaCode, FaMobileAlt, FaBullhorn } from "react-icons/fa";
import "./services.css";

const Services = () => {
  return (
    <section className="services">
      <h2>Our Services</h2>

      <div className="services-grid">
        <div className="service-card">
          <FaCode />
          <h3>Web Development</h3>
          <p>Modern, fast, and scalable web applications.</p>
        </div>

        <div className="service-card">
          <FaMobileAlt />
          <h3>App Development</h3>
          <p>High-quality mobile apps for your business.</p>
        </div>

        <div className="service-card">
          <FaBullhorn />
          <h3>Digital Marketing</h3>
          <p>Grow your brand and reach more customers.</p>
        </div>
      </div>
    </section>
  );
};

export default Services;
