// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-scroll";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left Logo */}
      <div className="navbar-left">
        <h2 className="logo">Tejas Sonawane</h2>
      </div>

      {/* Center/Right Menu */}
      <div className="navbar-right">
        <ul className="nav-links">
          <li><Link to="home" smooth={true} duration={500}>Home</Link></li>
          <li><Link to="about" smooth={true} duration={500}>About</Link></li>
          <li><Link to="resume" smooth={true} duration={500}>Resume</Link></li>
          <li><Link to="skills" smooth={true} duration={500}>Skills</Link></li>
          <li><Link to="projects" smooth={true} duration={500}>Projects</Link></li>
          <li><Link to="contact" smooth={true} duration={500}>Contact</Link></li>
        </ul>

        {/* Theme Toggle */}
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;
