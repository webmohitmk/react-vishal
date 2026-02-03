import React, { useState } from "react";

function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#121212" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        minHeight: "100vh",
        padding: "40px",
        transition: "0.3s",
      }}
    >
      <h2 className="mb-3">Theme Toggle Using useState ✅</h2>

      <button
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          backgroundColor: darkMode ? "#ffffff" : "#000000",
          color: darkMode ? "#000000" : "#ffffff",
        }}
      >
        {darkMode ? "Switch to Light 🌞" : "Switch to Dark 🌙"}
      </button>
    </div>
  );
}

export default ThemeToggle;
