import LoginModal from "../components/LoginModal";
import RegisterModal from "../components/RegisterModal";
import "../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { Link, Route, Routes } from "react-router-dom";

import Home from "../pages/home";
import AboutPage from "../pages/about";
import ContactPage from "../pages/contact";
import ServicesPage from "../pages/services";

function Header({ darkMode, toggleTheme }) {
  return (
    <>
      <nav
        className={`navbar navbar-expand-lg shadow-sm py-3 ${
          darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"
        }`}
      >
        <div className="container">
          {/* Left - Logo */}
          <a className="navbar-brand fw-bold" href="/">
            MyLogo
          </a>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Center + Right */}
          <div className="collapse navbar-collapse" id="mainNavbar">
            {/* Center - Nav Links */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-4">
              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/about">
                  About
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/services">
                  Services
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link fw-semibold" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>

            {/* Right - CTA Buttons */}
            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-primary"
                data-bs-toggle="modal"
                data-bs-target="#loginModal"
              >
                Login
              </button>

              <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#registerModal"
              >
                Get Started
              </button>

              {/* ✅ Theme Toggle Button */}
              <button
                className={`btn ${darkMode ? "btn-light" : "btn-dark"}`}
                onClick={toggleTheme}
              >
                {darkMode ? "Light 🌞" : "Dark 🌙"}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Modals */}
      <LoginModal />
      <RegisterModal />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/services" element={<ServicesPage />} />
      </Routes>
    </>
  );
}

export default Header;
