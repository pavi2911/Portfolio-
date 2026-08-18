import { useRef, useEffect } from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';

const ProjectCard = ({ project, idx }) => {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Spring config for smooth tilt
  const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);
  
  // Map mouse position to rotation (-5 to 5 degrees)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e) => {
    // Only apply tilt on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="project-card bg-white rounded-3xl overflow-hidden shadow-soft group relative"
      initial={{ opacity: 0, y: 100 }}
    >
      <div className="relative h-64 overflow-hidden bg-gray-100">
        {project.featured && (
          <motion.div 
            className="absolute top-4 left-4 z-10 bg-accent text-nearblack text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider"
            whileHover={{ y: -2 }}
          >
            Featured
          </motion.div>
        )}
        <motion.img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
      
      <div className="p-8">
        <h3 className="text-2xl font-bold font-display text-nearblack mb-2 group-hover:text-gray-700 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wide">
          {project.role}
        </p>
        
        <p className="text-gray-600 mb-6 line-clamp-3">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map(tag => (
            <span key={tag} className="flex items-center gap-1 bg-gray-50 border border-gray-100 text-gray-700 text-sm font-medium px-3 py-1 rounded-full">
              <Code2 size={14} className="text-gray-400" />
              {tag}
            </span>
          ))}
        </div>
        
        <a href="#" className="inline-flex items-center gap-2 font-bold text-nearblack hover:text-gray-600 transition-colors group/btn">
          View Project 
          <motion.span
            className="inline-block"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ArrowRight size={20} />
          </motion.span>
        </a>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const containerRef = useRef(null);

  const projects = [
    {
      title: 'Spotstar – Media Player Platform',
      role: 'Frontend Architect',
      description: 'Architected a media and music platform with a stylish, minimalist interface providing movie updates, trailers, and streaming controls.',
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      featured: true,
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Software Defect Prediction',
      role: 'ML Developer',
      description: 'Developed a deep learning model to predict software bugs and vulnerabilities across open-source codebases like Eclipse and MyLyn.',
      tags: ['Java', 'ML/AI', 'Eclipse'],
      featured: false,
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
    }
  ];

  useEffect(() => {
    // GSAP Stagger animation for cards
    const ctx = gsap.context(() => {
      gsap.to('.project-card', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={containerRef} className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold text-nearblack mb-4">Featured Projects</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">A selection of my recent work, showcasing my skills in frontend architecture and full-stack development.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 [perspective:1000px]">
        {projects.map((project, idx) => (
          <ProjectCard key={idx} project={project} idx={idx} />
        ))}
      </div>
      
      <motion.div 
        className="mt-16 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <a href="https://github.com/pavi2911" target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 bg-nearblack text-white px-8 py-4 rounded-full font-medium transition-all hover:bg-gray-800 hover:shadow-lg hover:-translate-y-1 group overflow-hidden relative">
          <span className="relative z-10">View All Projects</span>
          <span className="absolute inset-0 bg-gray-700 transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 z-0"></span>
        </a>
      </motion.div>
    </section>
  );
};

export default Projects;
