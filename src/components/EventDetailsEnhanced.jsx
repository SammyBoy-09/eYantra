import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const EventDetailsEnhanced = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeDay, setActiveDay] = useState(1);

  const schedule = [
    {
      day: 1,
      date: 'October 30, 2025',
      theme: 'Foundation & Theory',
      gradient: 'from-blue-600 to-cyan-500',
      sessions: [
        {
          time: '09:00 - 10:00',
          title: 'Registration & Inauguration',
          speaker: 'Organizing Committee',
          type: 'Opening',
          icon: '🎯',
        },
        {
          time: '10:00 - 11:30',
          title: 'Introduction to Embedded Systems',
          speaker: 'Industry Expert',
          type: 'Technical',
          icon: '💻',
        },
        {
          time: '11:30 - 11:45',
          title: 'Tea Break',
          speaker: null,
          type: 'Break',
          icon: '☕',
        },
        {
          time: '11:45 - 13:00',
          title: 'Microcontroller Architecture',
          speaker: 'Dr. S J Sugumar',
          type: 'Technical',
          icon: '🔧',
        },
        {
          time: '13:00 - 14:00',
          title: 'Lunch Break',
          speaker: null,
          type: 'Break',
          icon: '🍽️',
        },
        {
          time: '14:00 - 15:30',
          title: 'Robotics Fundamentals',
          speaker: 'E-Yantra Team',
          type: 'Technical',
          icon: '🤖',
        },
        {
          time: '15:30 - 15:45',
          title: 'Tea Break',
          speaker: null,
          type: 'Break',
          icon: '☕',
        },
        {
          time: '15:45 - 17:00',
          title: 'Hands-on Session - Basic Circuits',
          speaker: 'Prof. Ravi N',
          type: 'Practical',
          icon: '⚡',
        },
      ],
    },
    {
      day: 2,
      date: 'October 31, 2025',
      theme: 'Advanced Topics & Projects',
      gradient: 'from-orange-600 to-red-500',
      sessions: [
        {
          time: '09:00 - 10:30',
          title: 'Sensor Integration & IoT',
          speaker: 'Industry Expert',
          type: 'Technical',
          icon: '📡',
        },
        {
          time: '10:30 - 10:45',
          title: 'Tea Break',
          speaker: null,
          type: 'Break',
          icon: '☕',
        },
        {
          time: '10:45 - 12:00',
          title: 'Advanced Robotics Programming',
          speaker: 'E-Yantra Team',
          type: 'Technical',
          icon: '👨‍💻',
        },
        {
          time: '12:00 - 13:00',
          title: 'Lunch Break',
          speaker: null,
          type: 'Break',
          icon: '🍽️',
        },
        {
          time: '13:00 - 15:00',
          title: 'Project Development Workshop',
          speaker: 'Prof. Pothi Reddy K',
          type: 'Practical',
          icon: '🛠️',
        },
        {
          time: '15:00 - 15:15',
          title: 'Tea Break',
          speaker: null,
          type: 'Break',
          icon: '☕',
        },
        {
          time: '15:15 - 16:30',
          title: 'Project Presentations',
          speaker: 'Participants',
          type: 'Practical',
          icon: '🎤',
        },
        {
          time: '16:30 - 17:00',
          title: 'Valedictory & Certificate Distribution',
          speaker: 'Chief Patrons',
          type: 'Closing',
          icon: '🏆',
        },
      ],
    },
  ];

  const highlights = [
    {
      icon: '🎓',
      title: 'Expert Faculty',
      description: 'Learn from industry experts and experienced faculty members',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '🤝',
      title: 'Hands-on Training',
      description: 'Practical sessions with state-of-the-art equipment',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: '📜',
      title: 'Certification',
      description: 'E-Yantra IIT Bombay & CIT NC certified programme',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: '💡',
      title: 'Industry Insights',
      description: 'Real-world applications and case studies',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  const currentSchedule = schedule.find(s => s.day === activeDay);

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-tech-blue-500 via-tech-orange-500 to-tech-blue-500"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ backgroundSize: '200% 100%' }}
        />
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-tech-blue-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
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
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                📅
              </motion.span>
              Two-Day Programme
            </span>
            <motion.div
              className="h-1 w-24 bg-gradient-to-r from-tech-blue-500 to-tech-orange-500 mt-2 rounded-full mx-auto"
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
              Event Schedule
            </motion.span>
          </h2>
          <motion.p
            className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5 }}
          >
            A comprehensive programme covering embedded systems and robotics from fundamentals to advanced topics
          </motion.p>
        </motion.div>

        {/* Day Selector */}
        <motion.div
          className="flex justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6 }}
        >
          {schedule.map((daySchedule) => (
            <motion.button
              key={daySchedule.day}
              onClick={() => setActiveDay(daySchedule.day)}
              className={`relative px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 overflow-hidden ${
                activeDay === daySchedule.day
                  ? 'text-white shadow-2xl'
                  : 'text-gray-600 bg-white border-2 border-gray-200 hover:border-tech-blue-300 shadow-md'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeDay === daySchedule.day && (
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${daySchedule.gradient}`}
                  layoutId="activeDay"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span className="text-2xl">
                  {daySchedule.day === 1 ? '☀️' : '🌙'}
                </span>
                Day {daySchedule.day}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Schedule Content */}
        <motion.div
          key={activeDay}
          className="mb-16"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
        >
          {/* Date Header */}
          <motion.div
            className={`bg-gradient-to-r ${currentSchedule.gradient} text-white rounded-3xl p-8 mb-8 shadow-2xl overflow-hidden relative`}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '30px 30px',
              }} />
            </div>
            <div className="relative z-10">
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {activeDay === 1 ? '📚' : '🚀'}
              </motion.div>
              <h3 className="text-3xl font-bold mb-2">{currentSchedule.date}</h3>
              <p className="text-xl opacity-90">{currentSchedule.theme}</p>
            </div>
          </motion.div>

          {/* Sessions Timeline */}
          <div className="space-y-4">
            {currentSchedule.sessions.map((session, index) => (
              <motion.div
                key={index}
                className={`group relative ${
                  session.type === 'Break' ? 'opacity-60' : ''
                }`}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: session.type !== 'Break' ? 1.02 : 1 }}
              >
                {/* Timeline Line */}
                {index < currentSchedule.sessions.length - 1 && (
                  <div className="absolute left-14 top-20 w-0.5 h-12 bg-gradient-to-b from-tech-blue-400 to-transparent" />
                )}

                <div className={`relative bg-white rounded-2xl p-6 border-2 transition-all duration-300 ${
                  session.type === 'Break'
                    ? 'border-gray-200 bg-gray-50'
                    : 'border-gray-100 hover:border-tech-blue-300 shadow-lg hover:shadow-2xl'
                }`}>
                  <div className="flex items-start gap-6">
                    {/* Time Badge */}
                    <motion.div
                      className={`flex-shrink-0 w-24 text-center ${
                        session.type === 'Break'
                          ? 'text-gray-500'
                          : `bg-gradient-to-br ${currentSchedule.gradient} text-white`
                      } rounded-xl p-3 font-bold shadow-lg`}
                      whileHover={{ rotate: session.type !== 'Break' ? 5 : 0 }}
                    >
                      <div className="text-2xl mb-1">{session.icon}</div>
                      <div className="text-sm">{session.time}</div>
                    </motion.div>

                    {/* Session Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="text-xl font-bold text-gray-900 mb-2">
                            {session.title}
                          </h4>
                          {session.speaker && (
                            <p className="text-gray-600 flex items-center gap-2">
                              <span className="text-lg">👤</span>
                              {session.speaker}
                            </p>
                          )}
                        </div>
                        
                        {session.type !== 'Break' && (
                          <motion.span
                            className={`px-4 py-2 bg-gradient-to-r ${currentSchedule.gradient} text-white rounded-full text-sm font-bold shadow-lg whitespace-nowrap`}
                            whileHover={{ scale: 1.1 }}
                          >
                            {session.type}
                          </motion.span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Programme Highlights
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                {/* Card Glow */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${highlight.gradient} opacity-0 group-hover:opacity-30 rounded-2xl blur-xl transition-opacity`} />
                
                <div className="relative bg-white rounded-2xl p-6 border-2 border-gray-100 group-hover:border-transparent shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${highlight.gradient} rounded-2xl flex items-center justify-center text-3xl shadow-xl`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {highlight.icon}
                  </motion.div>
                  
                  <h4 className="font-bold text-gray-900 text-center mb-3">
                    {highlight.title}
                  </h4>
                  <p className="text-sm text-gray-600 text-center leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EventDetailsEnhanced;
