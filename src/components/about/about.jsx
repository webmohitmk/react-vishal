import React from "react";
import { FaUsers, FaChartLine, FaHandshake } from "react-icons/fa";
import "./about.css";

const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-left">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="About us"
          />
        </div>

        <div className="about-right">
          <h2>About Our Company</h2>
          <p>
            We are a digital agency helping businesses grow using modern
            technology, strategy, and design.
          </p>

          <div className="about-features">
            <div className="feature">
              <FaUsers />
              <span>Expert Team</span>
            </div>
            <div className="feature">
              <FaChartLine />
              <span>Business Growth</span>
            </div>
            <div className="feature">
              <FaHandshake />
              <span>Trusted Partner</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
