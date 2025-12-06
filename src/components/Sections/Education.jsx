import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, BookOpen, ArrowRight, PenTool, Search } from 'lucide-react';

const Education = () => {
  const timeline = [
    {
      year: "2018 - 2022",
      title: "BSS in Mass Communication & Journalism",
      institution: "Khulna University",
      description: "Studied the foundations of human communication, media ethics, and storytelling.",
      icon: <BookOpen className="w-5 h-5 text-white" />,
      color: "bg-blue-500",
      tags: ["Communication Theory", "Media Ethics", "Storytelling"]
    },
    {
      year: "2023",
      title: "MSS in Mass Communication & Journalism",
      institution: "Khulna University",
      description: "Thesis: 'Facebook's Privacy Policy'. Analyzed how algorithms shape user behavior and privacy.",
      icon: <Search className="w-5 h-5 text-white" />,
      color: "bg-indigo-500",
      tags: ["Research", "Data Privacy", "Digital Media"]
    },
    {
      year: "The Pivot",
      title: "Self-Taught Development",
      institution: "Online & Project-Based",
      description: "Bridged the gap between theory and practice. Learned to build the tools that shape communication.",
      icon: <PenTool className="w-5 h-5 text-white" />,
      color: "bg-brand-500",
      tags: ["UI/UX Design", "Frontend Dev", "Problem Solving"]
    },
    {
      year: "Present",
      title: "MERN Stack Developer",
      institution: "Full Stack Engineering",
      description: "Building interactive, user-centric web applications that invite participation.",
      icon: <Code className="w-5 h-5 text-white" />,
      color: "bg-green-500",
      tags: ["React", "Node.js", "MongoDB", "System Design"]
    }
  ];

  return (
    <section id="education" className="py-24 px-6 bg-slate-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-brand-100 rounded-full blur-3xl opacity-40"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The Evolution</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            My journey from understanding media to building it.
          </p>
        </motion.div>

        {/* Infographic Journey Map */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 rounded-full"></div>
          
          {/* Connecting Line (Mobile) */}
          <div className="md:hidden absolute left-8 top-0 h-full w-1 bg-slate-200 rounded-full"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4">
            {timeline.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative group"
              >
                {/* Timeline Node */}
                <div className={`absolute md:left-1/2 md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2 left-8 -translate-x-1/2 top-0 w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-110 ${item.color}`}>
                  {item.icon}
                </div>

                {/* Content Card */}
                <div className={`
                  relative bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300
                  ml-16 md:ml-0 md:w-full
                  ${index % 2 === 0 ? 'md:mb-24 md:mt-0' : 'md:mt-24 md:mb-0'}
                `}>
                  {/* Connector Line to Node */}
                  <div className={`
                    absolute w-1 bg-slate-200
                    hidden md:block left-1/2 -translate-x-1/2
                    ${index % 2 === 0 ? '-bottom-12 h-12' : '-top-12 h-12'}
                  `}></div>

                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-3 ${item.color}`}>
                    {item.year}
                  </span>
                  
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 font-medium mb-3 uppercase tracking-wide">{item.institution}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags && item.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] px-2 py-1 bg-slate-100 text-slate-600 rounded-md font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
