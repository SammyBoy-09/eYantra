import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { SplineScene } from "@/components/ui/splite";

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = 'Embedded Systems & Robotics';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const scrollToRegistration = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Ambient Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-orange-900/20"></div>
      
      {/* Full-screen 3D Background - Interactive across entire section */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto">
        <div className="absolute inset-0 lg:left-1/4 w-full h-full">
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
      
      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pointer-events-none"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Side - Content */}
          <div className="space-y-4 sm:space-y-6 md:space-y-8 order-2 lg:order-1 pointer-events-auto">
            {/* Animated Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center"
            >
              <motion.div
                className="relative px-4 py-2 sm:px-6 sm:py-3 bg-white/10 backdrop-blur-xl rounded-full border-2 border-white/30 shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.span
                  className="flex h-3 w-3 absolute -left-1 -top-1"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  <span className="absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75 animate-ping"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                </motion.span>
                <span className="text-xs sm:text-sm font-semibold text-white flex items-center gap-2">
                  <span className="text-orange-400">🎓</span>
                  Faculty Development Programme 2025
                </span>
              </motion.div>
            </motion.div>

            {/* Main Heading with Typing Animation */}
            <motion.div variants={itemVariants} className="space-y-3 sm:space-y-4">
              <motion.h1 
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-poppins leading-tight text-left"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.span
                  className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-white inline-flex flex-wrap items-center gap-2"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    backgroundSize: '200% auto',
                  }}
                >
                  {typedText}
                  {!isTypingComplete && (
                    <motion.span
                      className="inline-block w-1 h-10 sm:h-16 md:h-20 bg-orange-500 ml-2 align-middle"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </motion.span>
              </motion.h1>
            </motion.div>

            {/* 3D Info Cards */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-start justify-start gap-3 sm:gap-4 pt-2 sm:pt-4 flex-wrap"
            >
              {[
                { icon: '📅', text: '30th - 31st October 2025', gradient: 'from-blue-500 to-cyan-500' },
                { icon: '⏰', text: '9:00 AM - 6:00 PM', gradient: 'from-purple-500 to-pink-500' },
                { icon: '🎯', text: 'First Come First Serve', gradient: 'from-orange-500 to-red-500' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="group relative"
                  whileHover={{ scale: 1.05, x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-20 group-hover:opacity-40 blur-xl transition-opacity duration-500`} />
                  <div className="relative bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-2xl p-3 sm:p-4 shadow-xl">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <motion.span 
                        className="text-xl sm:text-2xl"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {item.icon}
                      </motion.span>
                      <span className="text-white font-semibold text-xs sm:text-sm">{item.text}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Organizers Card with Glass Morphism */}
            <motion.div 
              variants={itemVariants}
              className="pt-3 sm:pt-4"
            >
              <motion.div
                className="relative group"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-orange-500 to-blue-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                
                <div className="relative bg-white/10 backdrop-blur-2xl rounded-3xl border-2 border-white/20 p-4 sm:p-6 shadow-2xl">
                  <motion.p 
                    className="text-xs sm:text-sm text-blue-300 mb-4 sm:mb-5 tracking-wider uppercase text-left font-bold"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Organized By
                  </motion.p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-start gap-4 sm:gap-6">
                    {/* CIT NC Logo */}
                    <div className="w-32 sm:w-40 h-auto">
                      <img 
                        src="/citnc-logo.png" 
                        alt="CIT North Campus Logo" 
                        className="w-full h-auto object-contain brightness-110"
                      />
                    </div>
                    
                    <div className="text-xs sm:text-sm text-white/80 font-medium">
                      in association with
                    </div>
                    
                    {/* E-Yantra IIT Bombay Logo */}
                    <div className="w-32 sm:w-40 h-auto">
                      <img 
                        src="/eyantra-logo.png" 
                        alt="E-Yantra IIT Bombay Logo" 
                        className="w-full h-auto object-contain brightness-110"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Magnetic CTA Button */}
            <motion.div variants={itemVariants} className="pt-4 sm:pt-6">
              <motion.button
                onClick={scrollToRegistration}
                className="group relative inline-flex items-center justify-center px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-xl font-bold text-white overflow-hidden rounded-full shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Animated Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-tech-orange-500 via-red-500 to-tech-orange-500"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    backgroundSize: '200% auto',
                  }}
                />
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-tech-orange-400 to-red-400 blur-xl opacity-50 group-hover:opacity-100 transition-opacity" />
                
                {/* Button Content */}
                <span className="relative z-10 flex items-center gap-3">
                  Register Now
                  <motion.svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </motion.svg>
                </span>
              </motion.button>

              {/* Features Below Button */}
              <motion.div 
                className="flex flex-col sm:flex-row items-start sm:items-center justify-start gap-3 sm:gap-6 mt-4 sm:mt-5 text-white text-sm sm:text-base"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <motion.span 
                  className="flex items-center gap-2"
                  whileHover={{ scale: 1.1 }}
                >
                  <motion.svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-green-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </motion.svg>
                  <span className="font-semibold">No Registration Fee</span>
                </motion.span>
                <span className="text-white/60 hidden sm:inline">•</span>
                <motion.span 
                  className="font-semibold"
                  whileHover={{ scale: 1.1 }}
                >
                  Limited Seats
                </motion.span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Side - Empty spacer for layout balance */}
          <div className="order-1 lg:order-2 hidden lg:block"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
