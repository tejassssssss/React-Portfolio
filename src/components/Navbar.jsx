import React, { useState } from "react";
import { Link } from "react-scroll";
import ThemeToggle from "./ThemeToggle";
import { Menu } from "lucide-react"; 
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="logo">Tejas Sonawane</h2>
      </div>

      <div className="navbar-right">
        <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
          <li><Link to="home" smooth duration={500}>Home</Link></li>
          <li><Link to="about" smooth duration={500}>About</Link></li>
          <li><Link to="resume" smooth duration={500}>Resume</Link></li>
          <li><Link to="skills" smooth duration={500}>Skills</Link></li>
          <li><Link to="projects" smooth duration={500}>Projects</Link></li>
          <li><Link to="contact" smooth duration={500}>Contact</Link></li>
          <li className="theme-toggle-item"><ThemeToggle /></li>
        </ul>

        
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={28} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
