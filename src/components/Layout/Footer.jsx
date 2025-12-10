import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 py-12 px-6 border-t border-slate-900 text-slate-400 text-sm">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <p>&copy; {new Date().getFullYear()} Mehedi Hassan Shawon. Built with React & Tailwind.</p>
        <div className="flex gap-6">
          <motion.a 
            href="https://github.com/00Shawon"
            target="_blank"
            rel="noopener noreferrer" 
            whileHover={{ scale: 1.2, rotate: 5, color: "#fff" }}
            whileTap={{ scale: 0.9 }}
            className="hover:text-white transition-colors"
          >
            <Github size={20} />
          </motion.a>
          <motion.a 
            href="https://www.linkedin.com/in/mehedi-hassan-shawon"
            target="_blank"
            rel="noopener noreferrer" 
            whileHover={{ scale: 1.2, rotate: -5, color: "#fff" }}
            whileTap={{ scale: 0.9 }}
            className="hover:text-white transition-colors"
          >
            <Linkedin size={20} />
          </motion.a>
          <motion.a 
            href="#" 
            whileHover={{ scale: 1.2, rotate: 5, color: "#fff" }}
            whileTap={{ scale: 0.9 }}
            className="hover:text-white transition-colors"
          >
            <Twitter size={20} />
          </motion.a>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
