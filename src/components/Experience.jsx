import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: "Junior Software Engineer",
      company: "Sarjen System Pvt. Ltd. , Ahmedabad",
      period: "2025 - Present",
      description: "Works on .NET Core backend and SQL Server database for a Clinical Trial Management System & CI/CD for DevOps.",
    },
    {
      role: "Student",
      company: "RK University , Rajkot",
      period: "2021 - 2024",
      description: "Completed my Bachelor of Engineering in Computer Science with a strong foundation in software development, algorithms, and system design. Participated in hackathons and coding competitions.",
    }

  ];

  return (
    <section className="experience-section">
      <div className="container experience-container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="timeline-item"
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-period">{exp.period}</span>
                <h3 className="timeline-role">{exp.role}</h3>
                <h4 className="timeline-company">{exp.company}</h4>
                <p className="timeline-description">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
