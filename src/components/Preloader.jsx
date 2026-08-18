import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(onComplete, 800); // Wait a bit after hitting 100%
      }
      setProgress(current);
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream"
      initial={{ y: 0 }}
      exit={{ 
        y: '-100%', 
        transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } 
      }}
    >
      <motion.div 
        className="font-display font-bold text-4xl text-nearblack tracking-tight flex overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        PAVITHRAN
      </motion.div>
      <motion.div 
        className="mt-4 text-gray-500 font-medium font-sans text-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {progress}%
      </motion.div>
      
      {/* Progress bar line */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-1 bg-gray-200 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-nearblack"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "linear", duration: 0.2 }}
        />
      </div>
    </motion.div>
  );
};

export default Preloader;
