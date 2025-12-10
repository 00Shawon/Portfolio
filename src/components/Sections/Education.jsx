import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, BookOpen, Search, PenTool, Calendar } from 'lucide-react';

const Education = () => {
  const timeline = [
    {
      year: "2018 - 2022",
      title: "BSS in Mass Communication & Journalism",
      institution: "Khulna University",
      description: "Studied the foundations of human communication, media ethics, and storytelling. Learned how to craft narratives that resonate with diverse audiences.",
      icon: <BookOpen className="w-6 h-6 text-white" />,
      color: "bg-blue-500",
      lightColor: "bg-blue-100 text-blue-600",
      tags: ["Communication Theory", "Media Ethics", "Storytelling"]
    },
    {
      year: "2023",
      title: "MSS in Mass Communication & Journalism",
      institution: "Khulna University",
      description: "Thesis: 'Facebook's Privacy Policy'. Conducted in-depth research on how algorithms shape user behavior, privacy concerns, and digital interaction patterns.",
      icon: <Search className="w-6 h-6 text-white" />,
      color: "bg-indigo-500",
      lightColor: "bg-indigo-100 text-indigo-600",
      tags: ["Research", "Data Privacy", "Digital Media"]
    },
    {
      year: "The Pivot",
      title: "Self-Taught Development",
      institution: "Online & Project-Based",
      description: "Bridged the gap between theory and practice. Obsessively learned UI/UX design and full-stack development to build the tools that shape communication.",
      icon: <PenTool className="w-6 h-6 text-white" />,
      color: "bg-brand-500",
      lightColor: "bg-brand-100 text-brand-600",
      tags: ["UI/UX Design", "Frontend Dev", "Problem Solving"]
    },
    {
      year: "Present",
      title: "MERN Stack Developer",
      institution: "Full Stack Engineering",
      description: "Building interactive, user-centric web applications. combining my background in communication with technical expertise to create meaningful digital experiences.",
      icon: <Code className="w-6 h-6 text-white" />,
      color: "bg-green-500",
      lightColor: "bg-green-100 text-green-600",
      tags: ["React", "Node.js", "MongoDB", "System Design"]
    }
  ];

  return (
    <section id="education" className="py-24 px-6 bg-slate-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-100 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-brand-600 font-bold tracking-wider text-sm uppercase">My Journey</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">The Evolution</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            From understanding the theory of communication to building the digital tools that enable it.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-brand-200 to-green-200 md:-translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-20">
            {timeline.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Node (Icon) */}
                <div className="absolute left-4 md:left-1/2 top-0 md:top-8 w-10 h-10 md:w-12 md:h-12 -translate-x-1/2 flex items-center justify-center bg-white rounded-full border-4 border-slate-50 shadow-lg z-10">
                  <div className={`w-full h-full rounded-full flex items-center justify-center ${item.color} text-white shadow-inner`}>
                    {item.icon}
                  </div>
                </div>

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'
                }`}>
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
                  >
                    {/* Decorative gradient blob inside card */}
                    <div className={`absolute top-0 right-0 w-32 h-32 ${item.color} opacity-5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500`}></div>

                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4 ${item.lightColor} ${
                      index % 2 === 0 ? 'md:flex-row-reverse' : ''
                    }`}>
                      <Calendar size={14} />
                      {item.year}
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wide">{item.institution}</p>
                    
                    <p className="text-slate-600 leading-relaxed mb-6">
                      {item.description}
                    </p>

                    <div className={`flex flex-wrap gap-2 ${
                      index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                    }`}>
                      {item.tags.map((tag, i) => (
                        <span key={i} className="text-xs px-3 py-1.5 bg-slate-50 text-slate-600 rounded-lg font-medium border border-slate-100">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Empty Space for opposite side */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
