import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Download } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-slate-900 text-white text-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl -translate-y-1/2"
        ></motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl translate-y-1/2"
        ></motion.div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to create something great?</h2>
          <p className="text-slate-300 text-lg mb-10 leading-relaxed">
            I am currently looking for full-time opportunities as a Full-Stack or Frontend Developer.
            If you have a position that requires technical skill and clear communication, let's talk.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <motion.a 
              href="mailto:mehedishawon121@gmail.com" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-brand-600 rounded-lg font-bold hover:bg-brand-500 transition-all flex items-center justify-center gap-2 group"
            >
              <Mail className="w-5 h-5" />
              Send me an Email
            </motion.a>
            <motion.a 
              href="https://drive.google.com/file/d/1SM_PEvH9V0B7TlEmM5m1OnimzTSMGMMv/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-slate-800 rounded-lg font-bold hover:bg-slate-700 transition-all border border-slate-700 flex items-center justify-center gap-2 group"
            >
              <Download className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
              Download Resume
            </motion.a>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Phone</h3>
              <p className="text-xl font-semibold">+880 1234 567 890</p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">WhatsApp</h3>
              <p className="text-xl font-semibold">+880 1234 567 890</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
