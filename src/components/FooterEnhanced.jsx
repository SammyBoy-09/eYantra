import React from 'react';
import { motion } from 'framer-motion';

const FooterEnhanced = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', url: '#', color: 'from-blue-600 to-blue-400' },
    { name: 'Twitter', icon: '🐦', url: '#', color: 'from-sky-500 to-blue-400' },
    { name: 'Facebook', icon: '📘', url: '#', color: 'from-blue-700 to-blue-500' },
    { name: 'Instagram', icon: '📸', url: '#', color: 'from-pink-600 to-orange-500' },
  ];

  const quickLinks = [
    { name: 'About CIT NC', url: '#about-cit' },
    { name: 'About E-Yantra', url: '#about-eyantra' },
    { name: 'Event Schedule', url: '#event-details' },
    { name: 'Register', url: '#registration' },
  ];

  const contactInfo = [
    { icon: '📍', text: 'CIT NC, Near Kempegowda International Airport, Bangalore' },
    { icon: '📧', text: 'fdp@citnc.ac.in' },
    { icon: '📱', text: '+91 80 2222 3333' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Animated Wave at Top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-20"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="white"
            animate={{
              d: [
                "M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z",
                "M321.39,46.44c58-10.79,114.16-20.13,172-31.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,21,906.67,62,985.66,82.83c70.05,18.48,146.53,26.09,214.34,3V0H0V17.35A600.21,600.21,0,0,0,321.39,46.44Z",
                "M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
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

      <div className="relative pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* About Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="flex items-center gap-3 mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="w-12 h-12 bg-gradient-to-br from-tech-blue-500 to-tech-orange-500 rounded-xl flex items-center justify-center text-2xl shadow-lg"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  🎓
                </motion.div>
                <h3 className="text-2xl font-bold">FDP 2025</h3>
              </motion.div>
              <p className="text-gray-400 leading-relaxed mb-6">
                A two-day Faculty Development Programme on Embedded Systems & Robotics, organized by CIT NC and E-Yantra IIT Bombay.
              </p>
              <motion.div
                className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                <span className="text-2xl">📅</span>
                <span className="font-bold">Oct 30-31, 2025</span>
              </motion.div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="text-2xl">🔗</span>
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, i) => (
                  <motion.li
                    key={i}
                    whileHover={{ x: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <a
                      href={link.url}
                      className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                    >
                      <motion.span
                        className="text-tech-blue-400"
                        whileHover={{ scale: 1.3 }}
                      >
                        ›
                      </motion.span>
                      <span className="group-hover:underline">{link.name}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="text-2xl">📞</span>
                Contact Us
              </h3>
              <ul className="space-y-4">
                {contactInfo.map((info, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3"
                    whileHover={{ x: 5 }}
                  >
                    <motion.span
                      className="text-2xl flex-shrink-0"
                      whileHover={{ scale: 1.3, rotate: 10 }}
                    >
                      {info.icon}
                    </motion.span>
                    <span className="text-gray-400 text-sm leading-relaxed">
                      {info.text}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Social Links & Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="text-2xl">🌐</span>
                Connect With Us
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.url}
                    className={`flex items-center justify-center gap-2 bg-gradient-to-r ${social.color} p-3 rounded-xl shadow-lg`}
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-2xl">{social.icon}</span>
                    <span className="text-sm font-bold">{social.name}</span>
                  </motion.a>
                ))}
              </div>

            </motion.div>
          </div>

          {/* Divider */}
          <motion.div
            className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <motion.div
              className="text-gray-400 text-sm text-center md:text-left"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <p className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
                <span>© 2025</span>
                <motion.span
                  className="font-bold text-white"
                  whileHover={{ scale: 1.1, color: '#3b82f6' }}
                >
                  Cambridge Institute of Technology North Campus
                </motion.span>
                <span>& E-Yantra IIT Bombay. All rights reserved.</span>
              </p>
            </motion.div>

            {/* Scroll to Top Button */}
            <motion.button
              onClick={scrollToTop}
              className="flex items-center gap-2 bg-gradient-to-r from-tech-blue-600 to-tech-orange-600 px-6 py-3 rounded-full font-bold shadow-2xl"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Back to Top</span>
              <motion.svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ y: [-2, 2, -2] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </motion.svg>
            </motion.button>
          </div>

          {/* Powered By */}
          <motion.div
            className="text-center mt-8 pt-8 border-t border-white/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-gray-500 text-sm flex items-center justify-center gap-2 flex-wrap">
              <span>Powered by</span>
              <motion.span
                className="font-bold text-tech-blue-400"
                whileHover={{ scale: 1.1 }}
              >
                E-Yantra IIT Bombay
              </motion.span>
              <span>|</span>
              <motion.span
                className="font-bold text-tech-orange-400"
                whileHover={{ scale: 1.1 }}
              >
                Cambridge Institute of Technology NC
              </motion.span>
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default FooterEnhanced;
