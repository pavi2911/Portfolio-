// Custom easing curves
export const easeOutExpo = [0.19, 1, 0.22, 1];
export const easeInOutCubic = [0.645, 0.045, 0.355, 1];

// Staggered word/char reveal variants
export const textRevealVariants = {
  hidden: { opacity: 0, y: 50, rotateX: -45, filter: 'blur(10px)' },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: {
      delay: i * 0.05,
      duration: 0.8,
      ease: easeOutExpo,
    }
  })
};

// Card drop and settle
export const dropSettleVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

// Continuous float loop
export const floatLoopVariants = {
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};
