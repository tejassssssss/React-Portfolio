import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "Expensely App",
    description: "A personal finance tracker app to manage expenses and income.",
    demo: "https://expensely-frontend.vercel.app/",
    github: "https://github.com/tejassssssss/expensely-fronten",
  },
  {
    title: "Student Report Card Manager",
    description: "console-based Python application to manage student records.",
    demo: "https://colab.research.google.com/github/tejassssssss/student_report_card_manager/blob/main/Student_Report_Colab.ipynb",
    github: "https://github.com/tejassssssss/student_report_card_manager.git",
  },
  {
    title: "MERN ThinkBoard",
    description: "MERN stack application for collaborative task management.",
    demo: "https://mern-thinkboard-qg8t.onrender.com/",
    github: "https://github.com/tejassssssss/mern-thinkboard.git",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="projects-container">
        {projects.map((proj, index) => (
          <div key={index} className="project-card">
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
            <div className="project-links">
              <a href={proj.demo} target="_blank" rel="noopener noreferrer">
                Live Demo
              </a>
              <a href={proj.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
