import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const OrganizingTeamEnhanced = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const chiefPatrons = [
    {
      name: 'D K Mohan',
      role: 'Chairman, Cambridge Group of Institutions',
      category: 'Chief Patron',
      gradient: 'from-blue-600 to-cyan-500',
    },
    {
      name: 'Dr. K Udaya Kumar',
      role: 'Director, CIT NC',
      category: 'Chief Patron',
      gradient: 'from-purple-600 to-pink-500',
    },
    {
      name: 'Mr. Adviteeya Kumar Udaya',
      role: 'CEO, CIT NC',
      category: 'Chief Patron',
      gradient: 'from-orange-600 to-red-500',
    },
    {
      name: 'Dr. Prasad Naik Hamsavath',
      role: 'Principal, CIT NC',
      category: 'Chief Patron',
      gradient: 'from-green-600 to-emerald-500',
    },
  ];

  const committee = [
    {
      name: 'Dr. S J Sugumar',
      role: 'Dept. of ECE',
      icon: '👨‍🏫',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Prof. Pothi Reddy K',
      role: 'Dept. of CSE',
      icon: '👨‍💻',
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Prof. Ravi N',
      role: 'Dept. of ECE',
      icon: '👨‍🔬',
      color: 'from-green-500 to-emerald-500',
    },
    {
      name: 'Prof. Chandrahas',
      role: 'Dept. of ME',
      icon: '👨‍🔧',
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-tech-blue-400/20 to-purple-400/20 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-tech-orange-400/20 to-pink-400/20 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-tech-blue-600 font-bold text-sm tracking-wider uppercase flex items-center gap-2 justify-center">
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                👥
              </motion.span>
              Meet the Team
            </span>
            <motion.div
              className="h-1 w-24 bg-gradient-to-r from-tech-orange-500 to-tech-blue-500 mt-2 rounded-full mx-auto"
              initial={{ width: 0 }}
              animate={isInView ? { width: 96 } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 font-poppins mt-6">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.4 }}
            >
              Organizing Team
            </motion.span>
          </h2>
          <motion.p
            className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5 }}
          >
            Dedicated faculty and staff working together to make this FDP a success
          </motion.p>
        </motion.div>

        {/* Chief Patrons */}
        <div className="mb-20">
          <motion.h3
            className="text-3xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6 }}
          >
            Chief Patrons
          </motion.h3>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {chiefPatrons.map((patron, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.03, y: -10 }}
              >
                {/* Animated Glow */}
                <motion.div
                  className={`absolute -inset-2 bg-gradient-to-r ${patron.gradient} opacity-0 group-hover:opacity-30 rounded-3xl blur-2xl transition-opacity duration-500`}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                />
                
                <div className="relative bg-white rounded-3xl p-8 border-2 border-gray-100 group-hover:border-transparent shadow-xl group-hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  {/* Background Pattern */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-5"
                    style={{
                      backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
                      backgroundSize: '20px 20px',
                    }}
                  />
                  
                  {/* Avatar */}
                  <div className="flex items-center gap-6">
                    <motion.div
                      className={`flex-shrink-0 w-24 h-24 bg-gradient-to-br ${patron.gradient} rounded-2xl flex items-center justify-center text-white text-4xl font-bold shadow-2xl`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {patron.name.charAt(0)}
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="text-2xl font-bold text-gray-900 mb-2">{patron.name}</h4>
                      <p className="text-gray-600 leading-relaxed">{patron.role}</p>
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl ${patron.gradient} opacity-5 rounded-tl-full`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Organizing Committee */}
        <div>
          <motion.h3
            className="text-3xl font-bold text-gray-900 mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.8 }}
          >
            Organizing Committee
          </motion.h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {committee.map((member, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                {/* Card Glow */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${member.color} opacity-0 group-hover:opacity-30 rounded-2xl blur-xl transition-opacity`} />
                
                <div className="relative bg-white rounded-2xl p-6 border-2 border-gray-100 group-hover:border-tech-blue-300 shadow-lg group-hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  {/* Animated Icon Container */}
                  <motion.div
                    className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${member.color} rounded-2xl flex items-center justify-center text-4xl shadow-xl`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {member.icon}
                  </motion.div>
                  
                  {/* Info */}
                  <div className="text-center">
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">
                      {member.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {member.role}
                    </p>
                  </div>

                  {/* Animated Bottom Border */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${member.color}`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Note with Animation */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-50 to-orange-50 px-8 py-4 rounded-full border-2 border-tech-blue-200 shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <motion.svg
              className="w-6 h-6 text-tech-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </motion.svg>
            <span className="text-gray-700 font-semibold">
              For any queries, please contact the organizing committee
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default OrganizingTeamEnhanced;
