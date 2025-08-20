// src/components/Resume.jsx
import React from "react";
import "./Resume.css";

const Resume = () => {
  return (
    <section id="resume" className="resume-section">
      <h2>Resume</h2>
      <p>
        You can view or download my resume using the button below:
      </p>
      <a
        href="/TEJAS_RESUME.pdf"
        target="_blank"
        className="resume-button"
      >
        📄 Download Resume
      </a>
    </section>
  );
};

export default Resume;
