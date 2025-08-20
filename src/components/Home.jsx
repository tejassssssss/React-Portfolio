import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import "./Home.css";

const Home = () => {
  return (
    <section id="home" className="home">
      {/* Left Side Fixed Social Icons */}
      <div className="home-socials">
        <a href="https://github.com/tejassssssss" target="_blank"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/tejas-sonawane-b68954257/" target="_blank" ><FaLinkedin /></a>
        <a href="https://x.com/TejasSo01911802" target="_blank" ><FaTwitter /></a>
        <a href="https://www.instagram.com/dev_0xtejas/" target="_blank" ><FaInstagram /></a>
      </div>

      {/* Middle Content */}
      <div className="home-content">
        <span className="hello">Hello! 👋</span>
        <h1 className="name">I’m <span>Tejas</span></h1>
        <p className="tagline">
          Frontend Developer | Tech Enthusiast 
        </p>

        <div className="home-buttons">
          <a href="/TEJAS_RESUME.pdf" className="btn primary" download>Download CV</a>
          <a href="#contact" className="btn secondary">Get In Touch!</a>
        </div>
      </div>

      {/* Right Side Profile Image */}
      <div className="home-image">
        <div className="circle-bg"></div>
        <img src="/profile.png" alt="Profile" className="profile-img" />
      </div>
    </section>
  );
};

export default Home;
