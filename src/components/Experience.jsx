import { useRef, useEffect } from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';

const Experience = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  const experiences = [
    {
      role: 'Web Developer',
      company: 'Carrezza Global Solutions Pvt Ltd',
      duration: 'Dec 2025 – Present',
      bullets: [
        'Developing responsive, cross-browser web applications focusing on clean architecture and high usability.',
        'Collaborating on full-stack feature delivery, integrating modular frontend components with backend services.',
        'Refining UI/UX workflows and improving website loading speeds and performance benchmarks.'
      ]
    },
    {
      role: 'Executive — Technical & Customer Support',
      company: 'Hexaware Technologies',
      duration: 'Dec 2024 – Feb 2025',
      bullets: [
        'Acted as the first line of support for customers, efficiently resolving technical and service-related issues through direct chat communication.',
        'Collaborated with a dynamic team to swiftly troubleshoot and address customer needs, sustaining high service standards and satisfaction.',
        'Documented customer inquiries, troubleshooting workflows, and issue resolutions to support continuous service improvement.'
      ]
    },
    {
      role: 'Associate Trainer (Intern)',
      company: 'Faceprep',
      duration: '3 Months',
      bullets: [
        'Delivered technical training and mentored students in core programming paradigms and analytical problem solving.',
        'Conducted code reviews and assisted learners in debugging complex algorithmic problems.'
      ]
    }
  ];

  useEffect(() => {
    // GSAP ScrollTrigger to draw the line
    if (lineRef.current) {
      gsap.fromTo(lineRef.current, 
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true,
          }
        }
      );
    }
  }, []);

  return (
    <section id="experience" ref={containerRef} className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto overflow-hidden">
      <motion.div 
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold text-nearblack mb-4">Professional Experience</h2>
        <p className="text-gray-600">My journey building products and mentoring others.</p>
      </motion.div>

      <div className="relative">
        {/* Animated Line Container */}
        <div className="absolute inset-0 ml-5 -translate-x-px md:mx-auto md:translate-x-0 w-0.5 bg-gray-200">
          <div 
            ref={lineRef}
            className="w-full h-full bg-accent origin-top"
          ></div>
        </div>

        <div className="space-y-12 relative">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx} 
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
            >
              
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-accent text-nearblack shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Briefcase size={16} />
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-8 rounded-3xl bg-white shadow-soft hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-4 gap-2">
                  <h3 className="font-bold font-display text-2xl text-nearblack">{exp.role}</h3>
                  <span className="flex items-center gap-1 text-sm font-medium text-accent bg-accent/10 px-3 py-1.5 rounded-full whitespace-nowrap w-max">
                    <Calendar size={14} />
                    {exp.duration}
                  </span>
                </div>
                <p className="text-gray-500 font-semibold mb-6 uppercase tracking-wider text-sm">{exp.company}</p>
                
                <ul className="space-y-3">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 text-sm md:text-base leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-2 shrink-0"></span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
