import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe, MessageSquare, Hash } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="contact-content"
        >
          <h2 className="section-title">Let's Connect</h2>
          <p className="contact-description">
            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>

          <a href="mailto:hchauhan141203@gmail.com" className="contact-email">
            <Mail size={24} />
            hchauhan141203@gmail.com
          </a>

          <div className="social-links">

            <a href="https://wa.me/+919723732329" target="_blank" rel="noreferrer" className="social-link" aria-label="WhatsApp">
              <MessageSquare size={24} />
            </a>

          </div>
        </motion.div>
      </div>

      <div className="footer">
        <p>© {new Date().getFullYear()} Harsh Chauhan. All rights reserved.</p>
        <p className="footer-built">Built with React, Vite & Motion-Driven Design</p>
      </div>
    </section>
  );
};

export default Contact;
