import { Layout, Server, Database, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'],
      icon: Layout,
      color: 'bg-pastel-lavender'
    },
    {
      title: 'Backend & Database',
      skills: ['Python', 'Java', 'SQL', 'REST APIs'],
      icon: Database,
      color: 'bg-pastel-blue'
    },
    {
      title: 'Cloud & Infrastructure',
      skills: ['Microsoft Azure (AZ-900)', 'Cloud Architecture', 'Windows OS'],
      icon: Server,
      color: 'bg-pastel-yellow'
    },
    {
      title: 'Tools & Soft Skills',
      skills: ['Git/GitHub', 'Problem Solving', 'Team Management', 'Mentoring'],
      icon: Brain,
      color: 'bg-pastel-coral'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.15,
        // Optional diagonal wave stagger effect could be implemented via custom logic, 
        // but simple stagger looks very clean.
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, rotate: -5, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotate: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 } 
    }
  };

  return (
    <section id="skills" className="py-20 bg-white/50 border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-nearblack mb-4">Skills & Expertise</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">A comprehensive overview of my technical stack and professional strengths.</p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            // Create a slight diagonal stagger offset using grid column/row index if we wanted, 
            // but for a 4-col grid, simple index works fine.
            return (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                whileHover={{ y: -10, transition: { type: "spring", stiffness: 300 } }}
                className={`${category.color} rounded-3xl p-8 relative overflow-hidden group transition-shadow duration-300 hover:shadow-xl`}
              >
                {/* Decorative circle */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                
                <motion.div 
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                >
                  <Icon className="text-nearblack" size={24} />
                </motion.div>
                
                <h3 className="text-xl font-bold font-display text-nearblack mb-4 relative z-10">{category.title}</h3>
                
                <ul className="space-y-3 relative z-10">
                  {category.skills.map((skill, i) => (
                    <motion.li 
                      key={skill} 
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (i * 0.1) }}
                      viewport={{ once: true }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-nearblack mt-2"></div>
                      <span className="text-nearblack/80 font-medium">{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
