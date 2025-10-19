import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AnimatedGridPattern, FloatingOrbs, ParticleField, GradientMesh } from './ui/BackgroundEffects';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = 'Embedded Systems & Robotics';
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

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
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Background Effects */}
      <AnimatedGridPattern />
      <FloatingOrbs />
      <GradientMesh />
      <ParticleField />
      
      {/* Spotlight Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(255, 255, 255, 0.3) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-16 sm:pb-24"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="text-center space-y-4 sm:space-y-6 md:space-y-8">
          {/* Animated Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center"
          >
            <motion.div
              className="relative px-4 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-tech-blue-500/10 to-tech-orange-500/10 backdrop-blur-xl rounded-full border-2 border-tech-blue-300 shadow-lg"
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
                <span className="absolute inline-flex h-full w-full rounded-full bg-tech-orange-400 opacity-75 animate-ping"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-tech-orange-500"></span>
              </motion.span>
              <span className="text-xs sm:text-sm font-semibold text-gray-800 flex items-center gap-2">
                <span className="text-tech-orange-500">🎓</span>
                Faculty Development Programme 2025
              </span>
            </motion.div>
          </motion.div>

          {/* Main Heading with Typing Animation */}
          <motion.div variants={itemVariants} className="space-y-3 sm:space-y-4">
            <motion.h1 
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-poppins flex items-center justify-center flex-wrap gap-2 leading-tight"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-tech-blue-700 to-gray-900"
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
              </motion.span>
              {!isTypingComplete && (
                <motion.span
                  className="inline-block w-1 h-10 sm:h-16 md:h-20 bg-tech-orange-500 ml-2 align-middle"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}
            </motion.h1>
          </motion.div>

          {/* 3D Info Cards */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-5xl mx-auto pt-2 sm:pt-4"
          >
            {[
              { icon: '📅', text: '30th - 31st October 2025', gradient: 'from-blue-500 to-cyan-500' },
              { icon: '⏰', text: '9:00 AM - 6:00 PM', gradient: 'from-purple-500 to-pink-500' },
              { icon: '🎯', text: 'First Come First Serve', gradient: 'from-orange-500 to-red-500' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="group relative w-full sm:w-auto"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`} />
                <div className="relative bg-white/80 backdrop-blur-xl border-2 border-gray-200 rounded-2xl p-4 sm:p-5 shadow-xl">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <motion.span 
                      className="text-2xl sm:text-3xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {item.icon}
                    </motion.span>
                    <span className="text-gray-900 font-semibold text-sm sm:text-base">{item.text}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Organizers Card with Glass Morphism */}
          <motion.div 
            variants={itemVariants}
            className="max-w-4xl mx-auto pt-3 sm:pt-4"
          >
            <motion.div
              className="relative group"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-tech-blue-500 via-tech-orange-500 to-tech-blue-500 rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              
              <div className="relative bg-white/90 backdrop-blur-2xl rounded-3xl border-2 border-gray-200 p-4 sm:p-6 shadow-2xl">
                <motion.p 
                  className="text-xs sm:text-sm text-tech-blue-600 mb-4 sm:mb-5 tracking-wider uppercase text-center font-bold"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Organized By
                </motion.p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                  <motion.div 
                    className="text-center flex-1"
                    whileHover={{ scale: 1.05 }}
                  >
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                      Management
                    </h3>
                    <p className="text-tech-blue-600 font-semibold text-sm sm:text-base">
                      Cambridge Institute of Technology North Campus
                    </p>
                  </motion.div>
                  
                  <div className="flex items-center gap-3 sm:gap-4">
                    <motion.div
                      className="hidden sm:block w-px h-16 sm:h-20 bg-gradient-to-b from-transparent via-gray-400 to-transparent"
                      animate={{ scaleY: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    
                    <div className="text-xs sm:text-sm text-gray-600 font-medium px-2">
                      <motion.span
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        in association with
                      </motion.span>
                    </div>
                    
                    <motion.div
                      className="hidden sm:block w-px h-16 sm:h-20 bg-gradient-to-b from-transparent via-gray-400 to-transparent"
                      animate={{ scaleY: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    />
                  </div>
                  
                  <motion.div 
                    className="text-center flex-1"
                    whileHover={{ scale: 1.05 }}
                  >
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                      E-Yantra
                    </h3>
                    <p className="text-tech-orange-600 font-semibold text-sm sm:text-base">
                      Indian Institute of Technology Bombay
                    </p>
                  </motion.div>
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
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mt-4 sm:mt-5 text-gray-700 text-sm sm:text-base"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <motion.span 
                className="flex items-center gap-2"
                whileHover={{ scale: 1.1 }}
              >
                <motion.svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-green-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </motion.svg>
                <span className="font-semibold">No Registration Fee</span>
              </motion.span>
              <span className="text-gray-400 hidden sm:inline">•</span>
              <motion.span 
                className="font-semibold"
                whileHover={{ scale: 1.1 }}
              >
                Limited Seats
              </motion.span>
            </motion.div>
          </motion.div>

          {/* Modern Tech Decorative Elements */}
          <div className="absolute top-20 right-10 w-96 h-96 pointer-events-none hidden xl:block">
            <motion.div
              className="absolute top-0 right-0"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {/* Circuit Board Pattern */}
              <svg viewBox="0 0 200 200" className="w-full h-full opacity-10">
                <defs>
                  <linearGradient id="techGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                </defs>
                {/* Modern geometric patterns */}
                <circle cx="100" cy="100" r="80" stroke="url(#techGrad1)" strokeWidth="2" fill="none" opacity="0.6"/>
                <circle cx="100" cy="100" r="60" stroke="url(#techGrad1)" strokeWidth="1.5" fill="none" opacity="0.4"/>
                <circle cx="100" cy="100" r="40" stroke="url(#techGrad1)" strokeWidth="1" fill="none" opacity="0.3"/>
                <line x1="20" y1="100" x2="80" y2="100" stroke="url(#techGrad1)" strokeWidth="1" opacity="0.5"/>
                <line x1="120" y1="100" x2="180" y2="100" stroke="url(#techGrad1)" strokeWidth="1" opacity="0.5"/>
                <line x1="100" y1="20" x2="100" y2="80" stroke="url(#techGrad1)" strokeWidth="1" opacity="0.5"/>
                <line x1="100" y1="120" x2="100" y2="180" stroke="url(#techGrad1)" strokeWidth="1" opacity="0.5"/>
              </svg>
            </motion.div>
            
            {/* Floating Hexagons */}
            <motion.div
              className="absolute top-10 right-20"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg width="60" height="60" viewBox="0 0 60 60" className="opacity-20">
                <polygon 
                  points="30,5 50,17.5 50,42.5 30,55 10,42.5 10,17.5" 
                  stroke="#3b82f6" 
                  strokeWidth="2" 
                  fill="none"
                />
              </svg>
            </motion.div>
            
            <motion.div
              className="absolute bottom-20 right-40"
              animate={{
                y: [0, 15, 0],
                rotate: [0, -180, -360],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <svg width="40" height="40" viewBox="0 0 60 60" className="opacity-15">
                <polygon 
                  points="30,5 50,17.5 50,42.5 30,55 10,42.5 10,17.5" 
                  stroke="#f97316" 
                  strokeWidth="2" 
                  fill="none"
                />
              </svg>
            </motion.div>
          </div>

          {/* Bottom Left Decorative Elements */}
          <div className="absolute bottom-20 left-10 w-80 h-80 pointer-events-none hidden xl:block">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <linearGradient id="techGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
                {/* Tech nodes network */}
                <circle cx="50" cy="50" r="8" fill="url(#techGrad2)" opacity="0.6"/>
                <circle cx="150" cy="50" r="8" fill="url(#techGrad2)" opacity="0.6"/>
                <circle cx="50" cy="150" r="8" fill="url(#techGrad2)" opacity="0.6"/>
                <circle cx="150" cy="150" r="8" fill="url(#techGrad2)" opacity="0.6"/>
                <circle cx="100" cy="100" r="12" fill="url(#techGrad2)" opacity="0.8"/>
                
                <line x1="50" y1="50" x2="100" y2="100" stroke="url(#techGrad2)" strokeWidth="1" opacity="0.4"/>
                <line x1="150" y1="50" x2="100" y2="100" stroke="url(#techGrad2)" strokeWidth="1" opacity="0.4"/>
                <line x1="50" y1="150" x2="100" y2="100" stroke="url(#techGrad2)" strokeWidth="1" opacity="0.4"/>
                <line x1="150" y1="150" x2="100" y2="100" stroke="url(#techGrad2)" strokeWidth="1" opacity="0.4"/>
              </svg>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
