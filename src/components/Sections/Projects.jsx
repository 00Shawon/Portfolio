import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Palette, Users } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "The Gallery",
      description: "A secure platform for artists to showcase portfolios. Features a custom REST API, complex MongoDB aggregation pipelines for search, and atomic database updates for social interactions.",
      icon: <Palette size={48} />,
      tags: ["React", "Node.js", "Express", "MongoDB"],
      features: [
        "JWT Authentication & Secure Session Management",
        "Real-time \"Like\" system using MongoDB $inc",
        "Responsive layout with Tailwind CSS"
      ],
      color: "bg-blue-50 text-blue-600",
      type: "FULL STACK"
    },
    {
      title: "SkillSwap",
      description: "A peer-to-peer skill exchange platform. I focused heavily on the frontend architecture here, creating reusable components and implementing Firebase OAuth for seamless user onboarding.",
      icon: <Users size={48} />,
      tags: ["React", "Firebase", "DaisyUI"],
      features: [
        "Firebase Auth (Google Sign-in)",
        "Protected Routes with React Router",
        "State persistence & Error Handling"
      ],
      color: "bg-purple-50 text-purple-600",
      type: "SPA"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Full-stack applications built from scratch, demonstrating authentication, database design, and state management.</p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className={`p-8 flex items-center justify-center transition-colors ${index % 2 === 1 ? 'md:order-2 bg-slate-100 group-hover:bg-slate-200' : 'bg-slate-100 group-hover:bg-slate-200'}`}>
                  <motion.div 
                    className="text-center"
                    whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
                  >
                    <div className="text-6xl mb-4">{index === 0 ? '🎨' : '🤝'}</div>
                    <div className="font-bold text-slate-400 text-sm tracking-widest uppercase">{project.title}</div>
                  </motion.div>
                </div>
                
                <div className={`p-8 md:p-10 flex flex-col justify-between ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-slate-900">{project.title}</h3>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${index === 0 ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                        {project.type}
                      </span>
                    </div>
                    <p className="text-slate-600 mb-6">
                      {project.description}
                    </p>
                    
                    <div className="space-y-2 mb-8">
                      {project.features.map((feature, i) => (
                        <motion.div 
                          key={i} 
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * i }}
                          className="flex items-center gap-2 text-sm text-slate-700"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                          {feature}
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag, i) => (
                        <motion.span 
                          key={i} 
                          whileHover={{ scale: 1.1 }}
                          className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md border border-slate-200"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <motion.a 
                      href="#" 
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center text-sm font-semibold text-brand-600 hover:text-brand-700 group/link"
                    >
                      Live Demo <ExternalLink className="ml-1 w-4 h-4 group-hover/link:translate-x-0.5 transition-transform" />
                    </motion.a>
                    <motion.a 
                      href="#" 
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center text-sm font-semibold text-slate-600 hover:text-slate-900 group/link"
                    >
                      View Code <Github className="ml-1 w-4 h-4 group-hover/link:translate-x-0.5 transition-transform" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
