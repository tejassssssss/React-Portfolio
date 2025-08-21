import React, { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react"; 
import "./ThemeToggle.css";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-theme");
      document.body.classList.remove("light-theme");
    } else {
      document.body.classList.add("light-theme");
      document.body.classList.remove("dark-theme");
    }
  }, [darkMode]);

  return (
    <button
      className="theme-toggle"
      onClick={() => setDarkMode(!darkMode)}
      title="Toggle theme"
    >
      {darkMode ? <Moon size={22} strokeWidth={2} /> : <Sun size={22} strokeWidth={2} />}
    </button>
  );
};

export default ThemeToggle;
