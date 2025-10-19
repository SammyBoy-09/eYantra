import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const RegistrationEnhanced = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    institution: '',
    department: '',
    experience: '',
    expectations: '',
  });

  const [focusedField, setFocusedField] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        institution: '',
        department: '',
        experience: '',
        expectations: '',
      });
    }, 3000);
  };

  const formFields = [
    {
      name: 'name',
      label: 'Full Name',
      type: 'text',
      placeholder: 'Dr. John Doe',
      icon: '👤',
      required: true,
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      placeholder: 'john.doe@example.com',
      icon: '📧',
      required: true,
    },
    {
      name: 'phone',
      label: 'Phone Number',
      type: 'tel',
      placeholder: '+91 98765 43210',
      icon: '📱',
      required: true,
    },
    {
      name: 'institution',
      label: 'Institution Name',
      type: 'text',
      placeholder: 'Cambridge Institute of Technology',
      icon: '🏛️',
      required: true,
    },
    {
      name: 'department',
      label: 'Department',
      type: 'text',
      placeholder: 'Electronics & Communication Engineering',
      icon: '🎓',
      required: true,
    },
    {
      name: 'experience',
      label: 'Teaching Experience (Years)',
      type: 'number',
      placeholder: '5',
      icon: '📊',
      required: true,
    },
  ];

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-gradient-to-b from-white via-blue-50 to-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-0 w-full h-full opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(59, 130, 246, 0.2) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '40px 40px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        {/* Floating Orbs */}
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-orange-400/20 to-pink-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
                ✍️
              </motion.span>
              Secure Your Spot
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
              Register Now
            </motion.span>
          </h2>
          <motion.p
            className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5 }}
          >
            Limited seats available. Register early to confirm your participation
          </motion.p>
        </motion.div>

        {/* Registration Form */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 0.6 }}
        >
          {/* Form Container with Glass Effect */}
          <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl border-2 border-gray-200 shadow-2xl overflow-hidden">
            {/* Animated Border Glow */}
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-tech-blue-600 via-tech-orange-600 to-tech-blue-600 opacity-20 blur-xl"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ backgroundSize: '200% 100%' }}
            />

            <div className="relative p-8 sm:p-12">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {formFields.map((field, index) => (
                    <motion.div
                      key={field.name}
                      initial={{ opacity: 0, x: -30 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="relative"
                    >
                      <div className="relative">
                        {/* Icon */}
                        <motion.div
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl z-10"
                          animate={{
                            scale: focusedField === field.name ? 1.2 : 1,
                          }}
                        >
                          {field.icon}
                        </motion.div>

                        {/* Input Field */}
                        <motion.input
                          type={field.type}
                          id={field.name}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleChange}
                          onFocus={() => setFocusedField(field.name)}
                          onBlur={() => setFocusedField('')}
                          required={field.required}
                          placeholder={field.placeholder}
                          className="w-full pl-16 pr-4 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:border-tech-blue-500 focus:ring-4 focus:ring-tech-blue-100 transition-all duration-300 text-gray-900 placeholder-gray-400"
                          whileFocus={{ scale: 1.02 }}
                        />

                        {/* Label */}
                        <label
                          htmlFor={field.name}
                          className="absolute -top-2.5 left-12 px-2 bg-white text-xs text-tech-blue-600 font-bold"
                        >
                          {field.label} {field.required && <span className="text-red-500">*</span>}
                        </label>

                        {/* Focus Border Animation */}
                        {focusedField === field.name && (
                          <motion.div
                            className="absolute inset-0 rounded-2xl border-2 border-tech-blue-500 pointer-events-none"
                            layoutId="focusBorder"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {/* Expectations Textarea */}
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                    transition={{ delay: 1.3 }}
                    className="relative"
                  >
                    <div className="relative">
                      <motion.div
                        className="absolute left-4 top-4 text-2xl z-10"
                        animate={{
                          scale: focusedField === 'expectations' ? 1.2 : 1,
                        }}
                      >
                        💭
                      </motion.div>

                      <motion.textarea
                        id="expectations"
                        name="expectations"
                        value={formData.expectations}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('expectations')}
                        onBlur={() => setFocusedField('')}
                        rows="4"
                        placeholder="Share your expectations from this FDP..."
                        className="w-full pl-16 pr-4 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:border-tech-blue-500 focus:ring-4 focus:ring-tech-blue-100 transition-all duration-300 text-gray-900 placeholder-gray-400 resize-none"
                        whileFocus={{ scale: 1.02 }}
                      />

                      <label
                        htmlFor="expectations"
                        className="absolute -top-2.5 left-12 px-2 bg-white text-xs text-tech-blue-600 font-bold"
                      >
                        What are your expectations from this FDP?
                      </label>

                      {focusedField === 'expectations' && (
                        <motion.div
                          className="absolute inset-0 rounded-2xl border-2 border-tech-blue-500 pointer-events-none"
                          layoutId="focusBorder"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ delay: 1.4 }}
                    className="pt-4"
                  >
                    <motion.button
                      type="submit"
                      className="group relative w-full py-5 px-8 bg-gradient-to-r from-tech-blue-600 to-tech-orange-600 text-white font-bold text-lg rounded-2xl overflow-hidden shadow-2xl"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Animated Gradient Background */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-tech-orange-600 to-tech-blue-600"
                        initial={{ x: '100%' }}
                        whileHover={{ x: 0 }}
                        transition={{ duration: 0.5 }}
                      />

                      {/* Shimmer Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{
                          x: ['-200%', '200%'],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />

                      <span className="relative z-10 flex items-center justify-center gap-3">
                        <motion.span
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          🚀
                        </motion.span>
                        Submit Registration
                        <motion.svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </motion.svg>
                      </span>
                    </motion.button>
                  </motion.div>
                </form>
              ) : (
                // Success Message with Celebration Animation
                <motion.div
                  className="text-center py-16"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                >
                  <motion.div
                    className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-6xl shadow-2xl"
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      rotate: { duration: 1 },
                      scale: { duration: 0.5 },
                    }}
                  >
                    ✅
                  </motion.div>

                  <motion.h3
                    className="text-4xl font-bold text-gray-900 mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    Registration Successful! 🎉
                  </motion.h3>

                  <motion.p
                    className="text-xl text-gray-600 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    Thank you for registering. We'll send you a confirmation email shortly.
                  </motion.p>

                  {/* Confetti Effect */}
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-3 h-3 rounded-full"
                      style={{
                        background: ['#3b82f6', '#f97316', '#10b981', '#ec4899'][i % 4],
                        left: '50%',
                        top: '50%',
                      }}
                      animate={{
                        x: [(Math.random() - 0.5) * 400],
                        y: [(Math.random() - 0.5) * 400],
                        opacity: [1, 0],
                        scale: [1, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        delay: i * 0.05,
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          {/* Info Cards Below Form */}
          <motion.div
            className="grid sm:grid-cols-3 gap-6 mt-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 1.5 }}
          >
            {[
              { icon: '📅', title: 'Dates', text: 'Oct 30-31, 2025' },
              { icon: '🎟️', title: 'Limited Seats', text: 'Register Early' },
              { icon: '📧', title: 'Confirmation', text: 'Instant Email' },
            ].map((info, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg text-center"
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-4xl mb-3">{info.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2">{info.title}</h4>
                <p className="text-gray-600">{info.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default RegistrationEnhanced;
