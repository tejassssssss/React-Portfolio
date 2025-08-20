import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <h2 className="section-title">About Me</h2>
        <p>
          Hi, I'm <span className="highlight">Tejas</span>, a passionate developer 
          with a strong interest in building modern web applications and solving 
          real-world problems with technology.  
        </p>
        <p>
          My expertise lies in <b>React</b>, <b>JavaScript</b>, <b>Python</b>, 
          and <b>SQL</b>, and I enjoy working on projects that challenge me 
          to grow and learn.  
        </p>
        <p>
          When I'm not coding, I love exploring new technologies, collaborating 
          with people, and contributing to open-source projects.
        </p>

        <div className="about-buttons">
          <a href="/TEJAS_RESUME.pdf" download className="btn">Download Resume</a>
          <a href="#contact" className="btn secondary">Contact Me</a>
        </div>
      </div>
    </section>
  );
};

export default About;
