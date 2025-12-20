import React, { useState } from "react";

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={`d-flex flex-column justify-content-center align-items-center vh-100 
      ${isDark ? "bg-dark text-light" : "bg-light text-dark"}`}
    >
      <h2 className="mb-4">
        {isDark ? "Dark Mode " : "Light Mode "}
      </h2>

      <button
        className={`btn ${isDark ? "btn-light" : "btn-dark"}`}
        onClick={() => setIsDark(!isDark)}
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default ThemeToggle;
