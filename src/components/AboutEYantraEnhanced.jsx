import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const AboutEYantraEnhanced = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'Innovation Hub',
      description: 'Fostering creativity in embedded systems and robotics',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: 'Knowledge Sharing',
      description: 'Spreading awareness across India',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Skill Development',
      description: 'Empowering educators with practical skills',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Hands-on Learning',
      description: 'Practical approach to education',
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-gradient-to-b from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{ y }}
      >
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-tech-blue-400/30 to-purple-400/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-tech-orange-400/30 to-pink-400/30 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - E-Yantra Card */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative group">
              {/* Animated Glow */}
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-tech-blue-600 via-purple-600 to-tech-orange-600 rounded-3xl blur-2xl opacity-30 group-hover:opacity-60"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <motion.div
                className="relative bg-gradient-to-br from-tech-blue-600 via-tech-blue-700 to-tech-blue-800 rounded-3xl p-10 text-white shadow-2xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Animated Grid Background */}
                <motion.div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                    backgroundSize: '30px 30px',
                  }}
                  animate={{
                    backgroundPosition: ['0px 0px', '30px 30px'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* E-Yantra Logo */}
                  <motion.div
                    className="mb-8"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-white to-blue-100 rounded-2xl shadow-2xl">
                      <span className="text-4xl font-bold text-tech-blue-600">eY</span>
                    </div>
                  </motion.div>

                  <motion.h3
                    className="text-3xl font-bold mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.3 }}
                  >
                    E-Yantra Project
                  </motion.h3>
                  
                  <motion.p
                    className="text-blue-100 mb-8 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.4 }}
                  >
                    E-Yantra is a flagship project of the Ministry of Education (MoE) under the National Mission on
                    Education through ICT (NMEICT), hosted at IIT Bombay to promote embedded systems and robotics
                    education across colleges and polytechnics.
                  </motion.p>

                  {/* Animated Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {[
                      { value: '10+', label: 'Years of Impact' },
                      { value: '500+', label: 'Institutes Reached' },
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        className="relative group/stat"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                        transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="absolute inset-0 bg-white/10 rounded-xl blur-xl opacity-0 group-hover/stat:opacity-100 transition-opacity" />
                        <div className="relative bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                          <motion.div
                            className="text-4xl font-bold"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                          >
                            {stat.value}
                          </motion.div>
                          <div className="text-blue-100 text-sm mt-2">{stat.label}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* IIT Bombay Badge */}
                  <motion.div
                    className="inline-flex items-center gap-2 bg-tech-orange-500 text-white px-6 py-3 rounded-full shadow-xl font-bold"
                    whileHover={{ scale: 1.05 }}
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      y: {
                        duration: 2,
                        repeat: Infinity,
                      },
                    }}
                  >
                    <span>🎓</span>
                    <span>IIT Bombay</span>
                  </motion.div>
                </div>

                {/* Robot Icon - Animated */}
                <motion.div
                  className="absolute -bottom-10 -right-10 opacity-20"
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                  }}
                >
                  <svg className="w-40 h-40 text-white" viewBox="0 0 200 200" fill="currentColor">
                    <circle cx="100" cy="60" r="30"/>
                    <rect x="75" y="90" width="50" height="60" rx="5"/>
                    <rect x="60" y="100" width="15" height="40" rx="3"/>
                    <rect x="125" y="100" width="15" height="40" rx="3"/>
                    <rect x="80" y="150" width="15" height="35" rx="3"/>
                    <rect x="105" y="150" width="15" height="35" rx="3"/>
                  </svg>
                </motion.div>

                {/* Floating Particles */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 bg-white rounded-full"
                    style={{
                      top: `${20 + i * 15}%`,
                      left: `${10 + i * 18}%`,
                    }}
                    animate={{
                      y: [0, -30, 0],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 space-y-8"
          >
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
                    🚀
                  </motion.span>
                  About E-Yantra
                </span>
                <motion.div
                  className="h-1 w-24 bg-gradient-to-r from-tech-blue-500 to-purple-500 mt-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: 96 } : { width: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </motion.div>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 font-poppins leading-tight">
              Empowering Education Through
              <motion.span
                className="block text-transparent bg-clip-text bg-gradient-to-r from-tech-blue-600 via-purple-600 to-tech-orange-500 mt-2"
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
                Robotics & Innovation
              </motion.span>
            </h2>

            <motion.p
              className="text-lg text-gray-600 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.4 }}
            >
              E-Yantra is a pioneering robotics outreach program funded by the Ministry of Education (MoE) via NMEICT
              and hosted at the Indian Institute of Technology Bombay. The program aims to build capacity in embedded
              systems and robotics by training faculty and students across educational institutions in India.
            </motion.p>

            <motion.p
              className="text-gray-600 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.5 }}
            >
              Through hands-on workshops, competitions, and faculty development programs, E-Yantra promotes learning-by-doing
              and supports institutions in setting up modern labs for robotics and embedded systems education.
            </motion.p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-5 pt-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="group relative"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-xl blur-xl transition-opacity`} />
                  <div className="relative p-6 bg-white rounded-xl border-2 border-gray-100 group-hover:border-tech-blue-300 shadow-lg group-hover:shadow-2xl transition-all duration-300">
                    <motion.div
                      className={`w-14 h-14 bg-gradient-to-r ${feature.gradient} rounded-lg flex items-center justify-center text-white mb-4 shadow-lg`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {feature.icon}
                    </motion.div>
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutEYantraEnhanced;
