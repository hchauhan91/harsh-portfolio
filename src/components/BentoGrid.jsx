import React from 'react';
import { motion } from 'framer-motion';
import { Code2, GitBranch, ExternalLink, Briefcase, User, GraduationCap } from 'lucide-react';
import './BentoGrid.css';

const BentoGrid = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="projects" className="bento-section">
      <div className="container">
        <h2 className="section-title">Projects & Expertise</h2>

        <motion.div
          className="bento-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Main Project Card - Large */}
          <motion.div variants={itemVariants} className="bento-card col-span-8 bento-feature-card">
            <div className="bento-header">
              <Code2 className="bento-icon" />
              <span className="bento-tag">Featured</span>
            </div>
            <h3>Clinical Trial Management System</h3>
            <p>Full-stack enterprise application for managing clinical trial operations, site management, CRF/DCF workflows, and audit trails.</p>
            <div className="bento-footer">
              <div className="tech-stack">
                <span>React</span>
                <span>.NET 8</span>
                <span>SQL Server</span>
              </div>

            </div>
          </motion.div>

          {/* Skills Card - Small */}
          <motion.div variants={itemVariants} className="bento-card col-span-4">
            <div className="bento-header">
              <GitBranch className="bento-icon" />
              <h3>Core Skills</h3>
            </div>
            <div className="tech-stack mt-auto" style={{ gap: '12px' }}>
              <span>Spec Driven Development</span>
              <span>AI Assisted Code</span>
              <span>n8n Automation</span>
              <span>Github</span>
              <span>Jenkins</span>
              <span>Docker</span>
            </div>
          </motion.div>

          {/* About Me Card - Medium */}
          <motion.div variants={itemVariants} className="bento-card col-span-4 bento-about-card">
            <div className="bento-header">
              <User className="bento-icon" />
              <h3>About Me</h3>
            </div>
            <p className="about-text">
              I specialize in bridging the gap between exceptional design and robust engineering.
              Always learning, always building.
            </p>
          </motion.div>

          {/* HomeoBuddy Project - Medium */}
          <motion.div variants={itemVariants} className="bento-card col-span-8 bento-project-card">
            <div className="bento-header">
              <Briefcase className="bento-icon" />
              <span className="bento-tag">Under Development</span>
            </div>
            <h3>HomeoBuddy</h3>
            <p>A mobile application for Homeopathy doctors to track patients, record clinical notes, featuring an AI-enabled Medicine Suggestion System.</p>
            <div className="bento-footer">
              <div className="tech-stack">
                <span>Flutter</span>
                <span>AI Integration</span>
                <span>ASP.NET Core</span>
              </div>
            </div>
          </motion.div>

          {/* Shraddha Studio Project - Wide */}
          <motion.div variants={itemVariants} className="bento-card col-span-12 bento-project-card">
            <div className="bento-header">
              <Code2 className="bento-icon" />
              <span className="bento-tag">Web Development</span>
            </div>
            <h3>Shraddha Studio</h3>
            <p>A creative portfolio website designed and developed for a professional studio, showcasing high-quality visuals and modern web aesthetics.</p>
            <div className="bento-footer">
              <div className="tech-stack">
                <span>React</span>
                <span>Vite</span>
                <span>UI/UX</span>
              </div>
              <a href="https://shraddha-studio.vercel.app/" target="_blank" rel="noreferrer" className="bento-link"><ExternalLink size={18} /></a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default BentoGrid;
