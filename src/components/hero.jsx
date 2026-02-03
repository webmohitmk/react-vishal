import React, { useEffect, useState } from "react";
import "./Hero.css";

const slides = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${slides[currentSlide]})` }}
    >
      <div className="hero-overlay">
        <div className="hero-container">

          {/* Left Content */}
          <div className="hero-left">
            <h1>Grow Your Business With Us</h1>
            <p>
              We provide modern solutions to help your business scale faster
              and reach more customers worldwide.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">Get Started</button>
              <button className="btn-secondary">Learn More</button>
            </div>
          </div>

          {/* Right Form */}
          <div className="hero-right">
            <form className="hero-form">
              <h3>Request a Quote</h3>
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <input type="text" placeholder="Service Needed" />
              <button type="submit">Submit</button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
