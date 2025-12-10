import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Github, Linkedin, GraduationCap, Zap, Rocket } from 'lucide-react';
import profile from '../../assets/profilePicture.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden tech-grid-bg">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-100 rounded-full blur-3xl opacity-50 translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for Remote Work
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-blue-500">reliable</span> web systems.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
              Hi, I'm <strong>Mehedi Hassan Shawon</strong>. A MERN Stack Developer who combines engineering discipline with exceptional communication skills.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a href="#projects" className="px-8 py-4 bg-slate-900 text-white rounded-lg font-semibold hover:bg-brand-600 transition-all shadow-xl shadow-slate-900/20 text-center flex items-center justify-center gap-2 group">
                View Production Apps
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="https://drive.google.com/file/d/1SM_PEvH9V0B7TlEmM5m1OnimzTSMGMMv/view?usp=sharing" 
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-slate-300 bg-white text-slate-700 rounded-lg font-semibold hover:border-slate-900 hover:text-slate-900 transition-all text-center flex items-center justify-center gap-2"
              >
                Download Resume
              </a>
            </div>

            <div className="flex gap-6 items-center text-sm text-slate-500 pt-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-600" />
                Khulna, BD
              </div>
              <div className="w-px h-4 bg-slate-300"></div>
              <a href="https://github.com/00Shawon" target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 transition flex items-center gap-2">
                <Github className="w-5 h-5" />
                GitHub
              </a>
              <div className="w-px h-4 bg-slate-300"></div>
              <a href="https://www.linkedin.com/in/mehedi-hassan-shawon" target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 transition flex items-center gap-2">
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* User Photo */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:flex justify-center items-center relative"
          >
            {/* Decorative background elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 to-blue-500 rounded-full blur-[100px] opacity-20"></div>
            
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10"
            >
              <div className="relative w-[350px] h-[350px] md:w-[400px] md:h-[400px] rounded-full p-2 bg-white/10 backdrop-blur-sm border border-white/20 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-inner relative">
                  <img 
                    src={profile}
                    alt="Mehedi Hassan Shawon" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay gradient for better text contrast if needed, or just aesthetic */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                </div>
              </div>

              {/* Floating Badge 1 */}
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-4 top-10 bg-white p-3 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3"
              >
                <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                  <Rocket size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Experience</p>
                  <p className="text-sm font-bold text-slate-800">2+ Years</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -left-8 bottom-20 bg-white p-3 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3"
              >
                <div className="bg-green-100 p-2 rounded-lg text-green-600">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Projects</p>
                  <p className="text-sm font-bold text-slate-800">10+ Done</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
