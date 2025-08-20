import React from "react";
import "./Skills.css";

const Skills = () => {
  const skills = [
    { name: "HTML"},
    { name: "CSS"},
    { name: "JavaScript"},
    { name: "React"},
    { name: "SQL"},
    { name: "Python"},
  ];

  return (
    <section className="skills" id="skills">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <h3>{skill.name}</h3>
            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
