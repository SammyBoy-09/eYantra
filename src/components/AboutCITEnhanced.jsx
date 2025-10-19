import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const AboutCITEnhanced = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    { icon: '🎓', text: 'Affiliated to VTU, Belagavi', color: 'from-blue-500 to-cyan-500' },
    { icon: '✅', text: 'Approved by AICTE, New Delhi', color: 'from-green-500 to-emerald-500' },
    { icon: '📍', text: 'Located in North Bangalore', color: 'from-purple-500 to-pink-500' },
    { icon: '💼', text: 'Industry-Ready Programs', color: 'from-orange-500 to-red-500' },
    { icon: '🔬', text: 'State-of-the-Art Labs', color: 'from-cyan-500 to-blue-500' },
    { icon: '👥', text: 'Experienced Faculty', color: 'from-pink-500 to-purple-500' },
  ];

  const stats = [
    { value: '2013', label: 'Established', suffix: '' },
    { value: '5000', label: 'Students', suffix: '+' },
    { value: '100', label: 'Faculty', suffix: '+' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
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
    <section ref={ref} className="py-20 sm:py-32 bg-gradient-to-b from-white via-blue-50/30 to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-tech-blue-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-tech-orange-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col-reverse lg:flex-row lg:grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Content */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <motion.div
                className="inline-block"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-tech-blue-600 font-bold text-sm tracking-wider uppercase flex items-center gap-2">
                  <motion.span
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    🏛️
                  </motion.span>
                  About the Institute
                </span>
                <motion.div
                  className="h-1 w-24 bg-gradient-to-r from-tech-orange-500 to-tech-blue-500 mt-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: 96 } : { width: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              </motion.div>
            </div>
            
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 font-poppins leading-tight"
            >
              Cambridge Institute of Technology
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-tech-blue-600 to-tech-blue-400 mt-2"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                }}
                style={{
                  backgroundSize: '200% auto',
                }}
              >
                North Campus
              </motion.span>
            </motion.h2>
            
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 leading-relaxed"
            >
              Cambridge Institute of Technology North Campus (CIT NC) was established in 2013 as part of the Cambridge
              Group of Institutions. Affiliated to Visvesvaraya Technological University (VTU), Belagavi and approved by
              AICTE, New Delhi, CIT NC is located near Kempegowda International Airport and offers a serene campus with
              modern infrastructure.
            </motion.p>

            {/* Animated Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="relative group"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-tech-blue-500/20 to-tech-orange-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 group-hover:border-tech-blue-300 transition-colors">
                    <motion.div
                      className="text-3xl font-bold text-tech-blue-600"
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                    >
                      {stat.value}{stat.suffix}
                    </motion.div>
                    <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Highlights Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  className="group relative"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05, x: 10 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity blur-xl`} />
                  <div className="relative flex items-center gap-4 p-5 bg-white rounded-xl border-2 border-gray-100 group-hover:border-tech-blue-300 group-hover:shadow-xl transition-all duration-300">
                    <motion.span
                      className="text-3xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    >
                      {item.icon}
                    </motion.span>
                    <span className="text-gray-700 font-semibold">{item.text}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual Element with 3D Effect */}
          <motion.div
            variants={itemVariants}
            className="relative hidden lg:block"
          >
            <motion.div
              className="relative"
              style={{
                transformStyle: "preserve-3d",
              }}
              whileHover={{
                rotateY: 5,
                rotateX: 5,
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative bg-gradient-to-br from-tech-blue-50 via-blue-50 to-tech-orange-50 rounded-3xl p-8 shadow-2xl overflow-hidden">
                {/* Animated Background Pattern */}
                <motion.div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `radial-gradient(circle, #0070f3 1px, transparent 1px)`,
                    backgroundSize: '20px 20px',
                  }}
                  animate={{
                    backgroundPosition: ['0px 0px', '20px 20px'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Glowing Orbs */}
                <div className="absolute top-10 right-10 w-32 h-32 bg-tech-orange-400/30 rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-10 w-40 h-40 bg-tech-blue-400/30 rounded-full blur-3xl" />
                
                {/* Institute Image */}
                <motion.div 
                  className="relative z-10 aspect-video rounded-2xl shadow-2xl overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Image Layer */}
                  <img 
                    src="/CITNC-image.png" 
                    alt="Cambridge Institute of Technology North Campus" 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  
                  {/* Hover Gradient Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-tech-blue-500/20 to-tech-orange-500/20 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Bottom Gradient for Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-900/20 to-transparent" />
                  
                  {/* Text Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-1 drop-shadow-lg">CIT North Campus</h3>
                    <p className="text-white/90 text-sm drop-shadow-md">Excellence in Engineering Education</p>
                  </div>
                </motion.div>

                {/* Floating Elements */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-tech-blue-400 rounded-full"
                    style={{
                      top: `${20 + i * 30}%`,
                      left: `${10 + i * 20}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2 + i,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </div>

              {/* Floating Shadow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-tech-blue-200/50 via-tech-orange-200/50 to-tech-blue-200/50 rounded-3xl blur-3xl -z-10 opacity-30" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutCITEnhanced;
