import { useState } from 'react';
import { Mail, ArrowRight, Phone, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingInput = ({ label, type, name, required }) => {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  return (
    <div className="relative mb-6">
      <input
        type={type}
        name={name}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
        onChange={(e) => setHasValue(e.target.value.length > 0)}
        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none transition-colors peer"
      />
      <motion.label
        initial={false}
        animate={{
          y: focused || hasValue ? -28 : 16,
          x: focused || hasValue ? 0 : 20,
          scale: focused || hasValue ? 0.85 : 1,
          color: focused ? '#1A1A1A' : '#6B7280'
        }}
        className="absolute left-0 top-0 pointer-events-none font-medium origin-left"
      >
        {label}
      </motion.label>
      <motion.div 
        className="absolute bottom-0 left-0 h-[2px] bg-nearblack rounded-b-xl w-full origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
};

const FloatingTextarea = ({ label, name, required }) => {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  return (
    <div className="relative mb-8">
      <textarea
        name={name}
        required={required}
        rows="3"
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
        onChange={(e) => setHasValue(e.target.value.length > 0)}
        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none transition-colors peer resize-none"
      ></textarea>
      <motion.label
        initial={false}
        animate={{
          y: focused || hasValue ? -28 : 16,
          x: focused || hasValue ? 0 : 20,
          scale: focused || hasValue ? 0.85 : 1,
          color: focused ? '#1A1A1A' : '#6B7280'
        }}
        className="absolute left-0 top-0 pointer-events-none font-medium origin-left"
      >
        {label}
      </motion.label>
      <motion.div 
        className="absolute bottom-1.5 left-0 h-[2px] bg-nearblack rounded-b-xl w-full origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
};

const Footer = () => {
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleSubmit = (e) => {
    // For visual polish only (simulating network request)
    // The actual form uses action="mailto:..." so we allow it to submit 
    // normally after the animation if we wanted, but we'll just show the UI state
    // since mailto opens a client anyway. We'll just trigger the animation for polish.
    
    // In a real app we'd prevent default, but here we let the mailto trigger
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <footer id="contact" className="bg-[#f0e4db] pt-20 pb-10 border-t border-[#e3d5ca] overflow-hidden">
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Socials */}
          <div className="col-span-1 md:col-span-4">
            <a href="#" className="font-display font-bold text-3xl tracking-tight text-nearblack mb-4 block">PAVITHRAN</a>
            <p className="text-gray-600 mb-8 max-w-xs leading-relaxed">
              Building scalable web applications and intuitive user interfaces. Let's create something amazing together.
            </p>
            
            <div className="flex flex-col gap-5 mb-10">
              <a href="mailto:pavithranpavi29112000@gmail.com" className="flex items-center gap-4 text-gray-600 hover:text-nearblack transition-colors font-medium group">
                <motion.div whileHover={{ scale: 1.1, rotate: 10 }} className="p-3 bg-white rounded-full shadow-sm">
                  <Mail size={20} className="text-accent" />
                </motion.div>
                pavithranpavi29112000@gmail.com
              </a>
              <a href="tel:+917904426883" className="flex items-center gap-4 text-gray-600 hover:text-nearblack transition-colors font-medium group">
                <motion.div whileHover={{ scale: 1.1, rotate: -10 }} className="p-3 bg-white rounded-full shadow-sm">
                  <Phone size={20} className="text-accent" />
                </motion.div>
                +91 7904426883
              </a>
            </div>

            <div className="flex gap-4">
              <motion.a 
                whileHover={{ y: -5, backgroundColor: "#1A1A1A", color: "#FFFFFF" }}
                transition={{ type: "spring", stiffness: 300 }}
                href="https://github.com/pavi2911" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-nearblack shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </motion.a>
              <motion.a 
                whileHover={{ y: -5, backgroundColor: "#1A1A1A", color: "#FFFFFF" }}
                transition={{ type: "spring", stiffness: 300 }}
                href="https://in.linkedin.com/in/pavithran-a-462175229" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-nearblack shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </motion.a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="col-span-1 md:col-span-3">
            <h4 className="font-bold font-display text-nearblack text-xl mb-8">Menu</h4>
            <ul className="space-y-4">
              {['About', 'Projects', 'Skills', 'Experience'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-600 hover:text-nearblack font-medium relative group inline-block">
                    {item}
                    <span className="absolute left-0 bottom-0 w-full h-[2px] bg-nearblack transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Form */}
          <div className="col-span-1 md:col-span-5 bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100">
            <h4 className="font-bold font-display text-nearblack text-3xl mb-3">Get in touch</h4>
            <p className="text-gray-500 mb-10">Have a project in mind? Drop me a message.</p>
            
            <form 
              action="mailto:pavithranpavi29112000@gmail.com" 
              method="POST" 
              encType="text/plain"
              onSubmit={handleSubmit}
            >
              <FloatingInput label="Your Name" type="text" name="Name" required />
              <FloatingInput label="Your Email" type="email" name="Email" required />
              <FloatingTextarea label="Message" name="Message" required />
              
              <div className="h-14 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {status === 'idle' && (
                    <motion.button 
                      key="idle"
                      type="submit"
                      className="w-full h-full bg-nearblack text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 group relative overflow-hidden"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, width: 56, borderRadius: 28 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="relative z-10">Send Message</span>
                      <motion.span 
                        className="relative z-10 inline-block"
                        whileHover={{ x: 5 }}
                      >
                        <ArrowRight size={20} />
                      </motion.span>
                      <span className="absolute inset-0 bg-gray-800 transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 z-0"></span>
                    </motion.button>
                  )}
                  {status === 'loading' && (
                    <motion.div 
                      key="loading"
                      className="w-14 h-14 bg-nearblack rounded-full flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                    >
                      <motion.div 
                        className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      />
                    </motion.div>
                  )}
                  {status === 'success' && (
                    <motion.div 
                      key="success"
                      className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                    >
                      <motion.div
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      >
                        <Check size={24} />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-[#e3d5ca] flex flex-col items-center justify-center text-center gap-4">
          <p className="text-gray-500 text-sm font-medium">
            © {new Date().getFullYear()} Pavithran A. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
