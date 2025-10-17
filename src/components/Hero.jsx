import React from 'react';

const Hero = () => {
  const scrollToRegistration = () => {
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Tech Pattern Background */}
      <div className="absolute inset-0 tech-pattern opacity-40"></div>
      
      {/* Animated Circles */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-tech-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-40 right-10 w-64 h-64 bg-tech-orange-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-40 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-md border border-gray-200">
            <span className="flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-tech-orange-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-tech-orange-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-700">Faculty Development Programme 2025</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-poppins">
            <span className="block text-gray-900">Embedded Systems</span>
            <span className="block gradient-text">& Robotics</span>
          </h1>

          {/* Subtitle */}
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-xl sm:text-2xl text-gray-700 font-medium">
              Two-Day Faculty Development Programme
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-tech-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-lg font-medium">30th - 31st October 2025</span>
              </div>
              <div className="hidden sm:block w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-tech-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-lg font-medium">9:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>

          {/* Organized By */}
          <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-3">Organized By</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="text-center sm:text-right flex-1">
                <h3 className="text-lg font-bold text-gray-900">Cambridge Institute of Technology</h3>
                <p className="text-sm text-gray-600">North Campus (CIT NC)</p>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gray-300"></div>
              <div className="text-sm text-gray-500 font-medium">in association with</div>
              <div className="hidden sm:block w-px h-12 bg-gray-300"></div>
              <div className="text-center sm:text-left flex-1">
                <h3 className="text-lg font-bold text-gray-900">E-Yantra</h3>
                <p className="text-sm text-gray-600">IIT Bombay</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <button
              onClick={scrollToRegistration}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-tech-orange-500 to-tech-orange-600 rounded-full overflow-hidden shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Register Now
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-tech-orange-600 to-tech-orange-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </button>
            <p className="mt-4 text-sm text-gray-600">
              <span className="inline-flex items-center gap-1">
                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">No Registration Fee</span>
              </span>
              <span className="mx-2">•</span>
              <span className="font-medium">First Come First Serve</span>
            </p>
          </div>
        </div>
      </div>

      {/* Robot Illustration Placeholder */}
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-10 pointer-events-none hidden lg:block">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="60" r="30" fill="#0070f3"/>
          <rect x="75" y="90" width="50" height="60" rx="5" fill="#0070f3"/>
          <rect x="60" y="100" width="15" height="40" rx="3" fill="#0070f3"/>
          <rect x="125" y="100" width="15" height="40" rx="3" fill="#0070f3"/>
          <rect x="80" y="150" width="15" height="35" rx="3" fill="#0070f3"/>
          <rect x="105" y="150" width="15" height="35" rx="3" fill="#0070f3"/>
          <circle cx="90" cy="55" r="5" fill="white"/>
          <circle cx="110" cy="55" r="5" fill="white"/>
        </svg>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
