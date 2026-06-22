import React from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import HeroBackground from './HeroBackground';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <HeroBackground />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-content"
        >
          <div className="hero-badge">
            <Terminal size={16} />
            <span className="mono-text">Hello, World!</span>
          </div>
          <h1 className="hero-title">
            I'm <span className="text-gradient">Harsh Chauhan</span>.
            <br />
            Software Engineer.
          </h1>
          <p className="hero-subtitle">
            I build highly aesthetic, premium digital experiences and scalable architecture.
            Passionate about clean code and motion-driven design.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
