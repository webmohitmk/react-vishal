import React, { Component } from "react";
import "./Footer.css";

class Footer extends Component {
  render() {
    return (
      <footer className="footer">
        <div className="footer-container">

          {/* Left Section */}
          <div className="footer-left">
            <img
              src="https://www.tgcindia.com/assets/front/img/logo-tgc.png"
              alt="Company Logo"
              className="footer-logo"
            />
            <p className="footer-about">
              We are a leading company providing high-quality services and
              solutions to help your business grow.
            </p>
          </div>

          {/* Middle Section */}
          <div className="footer-middle">
            <div className="footer-links">
              <h4>Company</h4>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About Us</a></li>
                <li><a href="/services">Services</a></li>
                <li><a href="/careers">Careers</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>Support</h4>
              <ul>
                <li><a href="/contact">Contact</a></li>
                <li><a href="/faq">FAQ</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
                <li><a href="/terms">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>

          {/* Right Section */}
          <div className="footer-right">
            <h4>Contact Us</h4>
            <form className="footer-form">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <textarea placeholder="Your Message"></textarea>
              <button type="submit">Send</button>
            </form>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Your Company. All rights reserved.
        </div>
      </footer>
    );
  }
}

export default Footer;
