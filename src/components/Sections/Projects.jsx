import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Palette, Users, X, CheckCircle2, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "The Gallery",
      description: "A secure platform for artists to showcase portfolios. Features a custom REST API, complex MongoDB aggregation pipelines for search, and atomic database updates for social interactions.",
      icon: <Palette size={48} />,
      images: [
        "https://images.unsplash.com/photo-1501084817091-a4f3d1d19e07?auto=format&fit=crop&q=80&w=1000",
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1000",
        "https://images.unsplash.com/photo-1518998053901-5348d3969105?auto=format&fit=crop&q=80&w=1000"
      ],
      tags: ["React", "Node.js", "Express", "MongoDB"],
      features: [
        "JWT Authentication & Secure Session Management",
        "Real-time \"Like\" system using MongoDB $inc",
        "Responsive layout with Tailwind CSS"
      ],
      color: "bg-blue-50 text-blue-600",
      type: "FULL STACK",
      challenges: "Implementing a performant search system for thousands of images.",
      future: "Adding AI-based image tagging and recommendation system.",
      techStack: "MERN Stack, Cloudinary, JWT",
      github: "https://github.com/00Shawon/the-gallary",
      githubServer: "https://github.com/00Shawon/the-gallery-server",
      demo: "https://the-gallery-156c4.web.app"
    },
    {
      title: "SkillSwap",
      description: "A peer-to-peer skill exchange platform. I focused heavily on the frontend architecture here, creating reusable components and implementing Firebase OAuth for seamless user onboarding.",
      icon: <Users size={48} />,
      images: [
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000",
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1000",
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000"
      ],
      tags: ["React", "Firebase", "DaisyUI"],
      features: [
        "Firebase Auth (Google Sign-in)",
        "Protected Routes with React Router",
        "State persistence & Error Handling"
      ],
      color: "bg-purple-50 text-purple-600",
      type: "SPA",
      challenges: "Managing complex state across multiple steps of the exchange process.",
      future: "Real-time chat integration for users to negotiate swaps.",
      techStack: "React, Firebase, Tailwind, Context API",
      github: "https://github.com/00Shawon/Skill-Swap",
      demo: "https://skill-swap-01.netlify.app/"
    },
    {
      title: "TaskFlow",
      description: "A collaborative project management tool for small teams. Features drag-and-drop task boards, team assignments, and progress tracking.",
      icon: <CheckCircle2 size={48} />,
      images: [
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=1000",
        "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&q=80&w=1000",
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000"
      ],
      tags: ["React", "Redux", "Node.js", "Socket.io"],
      features: [
        "Drag-and-drop Kanban board",
        "Real-time updates with Socket.io",
        "Team member assignment & roles"
      ],
      color: "bg-green-50 text-green-600",
      type: "FULL STACK",
      challenges: "Synchronizing state in real-time across multiple connected clients.",
      future: "Mobile application and Slack integration.",
      techStack: "MERN, Socket.io, Redux Toolkit, DnD Kit",
      github: "#",
      demo: "#",
      isBuilding: true
    }
  ];

  const [showBuildingModal, setShowBuildingModal] = useState(false);

  const handleProjectInteraction = (project, e) => {
    e.preventDefault();
    if (project.isBuilding) {
      setShowBuildingModal(true);
    } else {
      setSelectedProject(project);
    }
  };

  const handleGithubClick = (project, e) => {
      if (project.isBuilding) {
          e.preventDefault();
          setShowBuildingModal(true);
      }
  }

  const ImageSlider = ({ images, showControls = false }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 3000);
      return () => clearInterval(timer);
    }, [images.length]);

    const nextSlide = (e) => {
      e.stopPropagation();
      setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = (e) => {
      e.stopPropagation();
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
      <div className="relative w-full h-full overflow-hidden group/slider">
        <AnimatePresence mode='wait'>
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full object-cover"
            alt="Project Preview"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        
        {showControls && (
          <>
            <button 
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/30 text-white rounded-full opacity-0 group-hover/slider:opacity-100 transition-opacity hover:bg-black/50"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/30 text-white rounded-full opacity-0 group-hover/slider:opacity-100 transition-opacity hover:bg-black/50"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
    );
  };

  return (
    <section id="projects" className="py-24 px-6 bg-slate-50 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-brand-600 font-bold tracking-wider text-sm uppercase">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">Featured Projects</h2>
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
              <div className="grid md:grid-cols-2 gap-0 h-full">
                {/* Image Section */}
                <div 
                    className={`relative h-64 md:h-auto overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''} cursor-pointer`}
                    onClick={(e) => handleProjectInteraction(project, e)}
                >
                  <ImageSlider images={project.images} />
                  
                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 p-6 text-white z-10">
                    <div className="text-6xl mb-2 opacity-80">{index === 0 ? '🎨' : index === 1 ? '🤝' : '✅'}</div>
                    <div className="font-bold text-white/90 text-sm tracking-widest uppercase">{project.title}</div>
                  </div>
                </div>
                
                {/* Content Section */}
                <div className={`p-8 md:p-10 flex flex-col justify-between ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-slate-900">{project.title}</h3>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                        index === 0 ? 'bg-blue-100 text-blue-700' : 
                        index === 1 ? 'bg-purple-100 text-purple-700' : 
                        'bg-green-100 text-green-700'
                      }`}>
                        {project.type}
                      </span>
                    </div>
                    <p className="text-slate-600 mb-6 line-clamp-3">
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
                    <button 
                      onClick={(e) => handleProjectInteraction(project, e)}
                      className="inline-flex items-center text-sm font-semibold text-brand-600 hover:text-brand-700 group/link cursor-pointer"
                    >
                      View Details <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </button>
                    <motion.a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleGithubClick(project, e)}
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

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          >
            <div 
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            ></div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row overflow-hidden z-10"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors z-10 shadow-lg"
              >
                <X size={20} />
              </button>

              {/* Modal Image Section */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-slate-100">
                <ImageSlider images={selectedProject.images} showControls={true} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8 pointer-events-none">
                   <div className="text-white">
                      <h3 className="text-3xl font-bold mb-2">{selectedProject.title}</h3>
                      <p className="font-medium opacity-90">{selectedProject.type}</p>
                   </div>
                </div>
              </div>

              {/* Modal Content Section */}
              <div className="w-full md:w-1/2 p-8 overflow-y-auto">
                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                       Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.split(', ').map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Challenges</h4>
                    <p className="text-slate-600 leading-relaxed">{selectedProject.challenges}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Future Plans</h4>
                    <p className="text-slate-600 leading-relaxed">{selectedProject.future}</p>
                  </div>

                  <div className="pt-4 flex flex-col gap-3">
                    <a 
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold text-center hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/20"
                    >
                      Live Demo
                    </a>
                    <div className="flex gap-3">
                        <a 
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 border border-slate-200 text-slate-700 py-3 rounded-xl font-bold text-center hover:border-slate-900 hover:text-slate-900 transition-all"
                        >
                        {selectedProject.githubServer ? "Client Repo" : "GitHub Repo"}
                        </a>
                        {selectedProject.githubServer && (
                            <a 
                            href={selectedProject.githubServer}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 border border-slate-200 text-slate-700 py-3 rounded-xl font-bold text-center hover:border-slate-900 hover:text-slate-900 transition-all"
                            >
                            Server Repo
                            </a>
                        )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Building Modal */}
      <AnimatePresence>
        {showBuildingModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          >
            <div 
              onClick={() => setShowBuildingModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            ></div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center z-10"
            >
              <button 
                onClick={() => setShowBuildingModal(false)}
                className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="w-20 h-20 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Palette size={40} className="animate-bounce" />
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Work in Progress!</h3>
              <p className="text-slate-600 mb-8">
                I'm currently building this project with some exciting new features. Check back soon for the launch!
              </p>
              
              <button 
                onClick={() => setShowBuildingModal(false)}
                className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
