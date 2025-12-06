import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Terminal } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Daily Drivers",
      icon: <Code2 className="w-6 h-6" />,
      color: "text-green-600 bg-green-100",
      skills: [
        { name: "JavaScript (ES6+)", level: "bg-green-500" },
        { name: "React.js", level: "bg-green-500" },
        { name: "Tailwind CSS", level: "bg-green-500" },
        { name: "HTML5 / CSS3", level: "bg-green-500" }
      ]
    },
    {
      title: "Competent",
      icon: <Database className="w-6 h-6" />,
      color: "text-blue-600 bg-blue-100",
      skills: [
        { name: "Node.js / Express", level: "bg-blue-500" },
        { name: "MongoDB / Mongoose", level: "bg-blue-500" },
        { name: "Git & GitHub", level: "bg-blue-500" },
        { name: "Firebase Auth", level: "bg-blue-500" }
      ]
    },
    {
      title: "Learning Now",
      icon: <Terminal className="w-6 h-6" />,
      color: "text-purple-600 bg-purple-100",
      skills: [
        { name: "Next.js", level: "bg-purple-400" },
        { name: "TypeScript", level: "bg-purple-400" },
        { name: "Docker", level: "bg-purple-400" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-white relative">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Technical Proficiency</h2>
          <p className="text-slate-600">My honest assessment of my current stack.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-brand-500 hover:shadow-lg transition-all"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${category.color}`}>
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{category.title}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill, i) => (
                  <li key={i} className="flex items-center justify-between text-slate-600">
                    <span>{skill.name}</span>
                    <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                        className={`h-full rounded-full ${skill.level}`}
                      ></motion.div>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
