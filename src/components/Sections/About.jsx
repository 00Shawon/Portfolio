import React from 'react';
import { motion } from 'framer-motion';
import { Tv, BrainCircuit, Hammer } from 'lucide-react';

const About = () => {
  const chapters = [
    {
      icon: <Tv className="w-8 h-8 text-blue-600" />,
      title: "The Observer",
      subtitle: "Consumption",
      bg: "bg-blue-50",
      border: "border-blue-100",
      text: "Fascinated by how stories reached me—from Mr. Bean on TV to Game of Thrones on mobile. I realized media wasn't just content; it was a connection."
    },
    {
      icon: <BrainCircuit className="w-8 h-8 text-purple-600" />,
      title: "The Analyst",
      subtitle: "Understanding",
      bg: "bg-purple-50",
      border: "border-purple-100",
      text: "Studied 'The Medium is the Message'. My thesis on Facebook's privacy policy revealed how algorithms shape our reality. We don't just watch; we interact."
    },
    {
      icon: <Hammer className="w-8 h-8 text-brand-600" />,
      title: "The Architect",
      subtitle: "Creation",
      bg: "bg-brand-50",
      border: "border-brand-100",
      text: "Decided to stop just analyzing and start building. Taught myself the MERN stack to craft the very tools that shape human connection."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-brand-600 font-bold tracking-wider text-sm uppercase">My Story</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-slate-900">From Consumer to Creator</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-brand-200 -z-10"></div>

          {chapters.map((chapter, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="bg-white p-8 rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group"
            >
              <div className={`w-16 h-16 rounded-2xl ${chapter.bg} ${chapter.border} border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {chapter.icon}
              </div>
              
              <div className="mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{chapter.subtitle}</span>
                <h3 className="text-xl font-bold text-slate-900">{chapter.title}</h3>
              </div>
              
              <p className="text-slate-600 leading-relaxed">
                {chapter.text}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="mb-12 p-8 bg-slate-50 rounded-2xl border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Beyond the Code</h3>
            <p className="text-slate-600 max-w-2xl mx-auto">
              When I'm not debugging, you'll find me exploring the world through a camera lens 📸, 
              getting lost in a good sci-fi novel 📚, or experimenting with new recipes in the kitchen 🍳.
            </p>
          </div>

          <p className="text-xl font-medium text-slate-900 italic">
            "We shape our tools, and thereafter our tools shape us."
          </p>
          <p className="text-sm text-slate-500 mt-2">— Marshall McLuhan</p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
