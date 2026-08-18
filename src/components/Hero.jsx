import { Star, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { textRevealVariants, floatLoopVariants } from '../lib/animations';
import { useCountUp } from '../hooks/useCountUp';

const Hero = () => {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  
  const stats = [
    { value: 2, label: 'Years Exp.', suffix: '+' },
    { value: 3, label: 'Key Projects', suffix: '+' },
    { value: 900, label: 'Certified', prefix: 'AZ-' },
    { value: 100, label: 'Commitment', suffix: '%' }
  ];

  // Call hook for each stat - we need separate variables
  const count1 = useCountUp(stats[0].value);
  const count2 = useCountUp(stats[1].value);
  const count3 = useCountUp(stats[2].value);
  const count4 = useCountUp(stats[3].value);

  useEffect(() => {
    // Parallax effect
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });

    tl.to(imageRef.current, { y: 150, ease: 'none' }, 0);
    tl.to(textRef.current, { y: -50, ease: 'none' }, 0);

    return () => tl.kill();
  }, []);

  const headingText = "Building web apps people love.";
  const words = headingText.split(" ");

  return (
    <section id="about" ref={heroRef} className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden min-h-screen flex flex-col justify-center">
      
      {/* Floating Background Elements */}
      <motion.div 
        className="absolute top-20 left-10 w-64 h-64 bg-pastel-yellow/30 rounded-full blur-3xl -z-20"
        animate={{ y: [0, -30, 0], x: [0, 20, 0], scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-80 h-80 bg-pastel-blue/30 rounded-full blur-3xl -z-20"
        animate={{ y: [0, 40, 0], x: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/3 w-40 h-40 bg-pastel-coral/20 rounded-full blur-2xl -z-20"
        animate={{ y: [0, -50, 0], x: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Content */}
        <div ref={textRef} className="space-y-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block bg-white px-4 py-1.5 rounded-full shadow-sm text-sm font-semibold text-gray-700 tracking-wide border border-gray-100"
          >
            👋 Hello, I'm Pavithran
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-6xl lg:text-[4rem] font-extrabold leading-[1.1] tracking-tight flex flex-wrap gap-x-4"
            initial="hidden"
            animate="visible"
          >
            {words.map((word, i) => (
              <motion.span key={i} custom={i} variants={textRevealVariants} className="inline-block">
                {word === 'love.' ? (
                  <span className="relative inline-block">
                    <span className="relative z-10">{word}</span>
                    <motion.span 
                      className="absolute bottom-1 left-0 h-4 bg-accent/40 -z-10 rounded"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 1, duration: 0.6, ease: "easeOut" }}
                    />
                  </span>
                ) : word}
              </motion.span>
            ))}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed"
          >
            Goal-driven and detail-oriented Full-Stack Web Developer. 
            Passionate about crafting scalable web interfaces, optimizing performance, and building clean architectures.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <a href="#contact" className="inline-flex justify-center items-center gap-2 bg-nearblack text-white px-8 py-4 rounded-full font-medium transition-all hover:bg-gray-800 hover:shadow-lg hover:-translate-y-1 group overflow-hidden relative">
              <span className="relative z-10">Let's Connect</span>
              <span className="absolute inset-0 bg-gray-700 transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 z-0"></span>
            </a>
            <a href="/Pavithran%20A.pdf" download="Pavithran A.pdf" className="inline-flex justify-center items-center gap-2 bg-white text-nearblack px-8 py-4 rounded-full font-medium hover:bg-gray-50 transition-transform hover:scale-105 active:scale-95 shadow-md border border-gray-100">
              <Download size={20} />
              Download CV
            </a>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-sm text-gray-500 font-medium flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Open to full-time roles
          </motion.p>
        </div>
        
        {/* Right Column: Image */}
        <div ref={imageRef} className="relative mx-auto lg:ml-auto w-full max-w-md lg:max-w-none">
          {/* Decorative Background Shape */}
          <motion.div 
            className="absolute inset-0 bg-pastel-coral rounded-[3rem] -z-10 opacity-70"
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 3 }}
            transition={{ type: "spring", duration: 1.5, delay: 0.3 }}
          ></motion.div>
          
          {/* Main Image Frame */}
          <motion.div 
            className="relative rounded-[3rem] overflow-hidden border-8 border-white shadow-xl aspect-[4/5] bg-gray-100"
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            animate={{ clipPath: "circle(100% at 50% 50%)" }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
          >
            <motion.img 
              src="/pavi.jpeg" 
              alt="Pavithran A" 
              className="w-full h-full object-cover"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
            />
          </motion.div>
          
          {/* Floating Badges */}
          <motion.div 
            className="absolute -top-6 -right-6 lg:-right-10 bg-accent rounded-full px-5 py-3 shadow-lg flex items-center gap-2"
            initial={{ opacity: 0, scale: 0, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", delay: 1.2, damping: 12 }}
            onAnimationComplete={() => {
              // Add continuous float after entry
            }}
          >
            <motion.div variants={floatLoopVariants} animate="animate" className="flex items-center gap-2">
              <Star className="fill-nearblack text-nearblack" size={20} />
              <span className="font-bold text-nearblack">8.93 CGPA</span>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="absolute -bottom-6 -left-6 lg:-left-10 bg-white rounded-full px-5 py-3 shadow-lg flex items-center gap-2 border border-gray-100"
            initial={{ opacity: 0, scale: 0, rotate: 20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", delay: 1.4, damping: 12 }}
          >
            <motion.div variants={floatLoopVariants} animate="animate" style={{ animationDelay: '1s' }} className="flex items-center gap-2">
              <span className="text-2xl">🎓</span>
              <div className="flex flex-col">
                <span className="font-bold text-nearblack leading-tight">MCA Grad</span>
                <span className="text-xs text-gray-500 font-medium">2024</span>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
      
      {/* Stats Row */}
      <div className="mt-20 pt-10 border-t border-gray-200/60">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center" ref={count1.ref}>
            <h3 className="text-4xl font-display font-bold text-nearblack mb-2">
              {stats[0].prefix}{count1.count}{stats[0].suffix}
            </h3>
            <p className="text-gray-500 font-medium text-sm uppercase tracking-wider">{stats[0].label}</p>
          </div>
          <div className="text-center relative" ref={count2.ref}>
            <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-gray-200"></div>
            <h3 className="text-4xl font-display font-bold text-nearblack mb-2">
              {stats[1].prefix}{count2.count}{stats[1].suffix}
            </h3>
            <p className="text-gray-500 font-medium text-sm uppercase tracking-wider">{stats[1].label}</p>
          </div>
          <div className="text-center relative" ref={count3.ref}>
            <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-gray-200"></div>
            <h3 className="text-4xl font-display font-bold text-nearblack mb-2">
              {stats[2].prefix}{count3.count}{stats[2].suffix}
            </h3>
            <p className="text-gray-500 font-medium text-sm uppercase tracking-wider">{stats[2].label}</p>
          </div>
          <div className="text-center relative" ref={count4.ref}>
            <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-gray-200"></div>
            <h3 className="text-4xl font-display font-bold text-nearblack mb-2">
              {stats[3].prefix}{count4.count}{stats[3].suffix}
            </h3>
            <p className="text-gray-500 font-medium text-sm uppercase tracking-wider">{stats[3].label}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
