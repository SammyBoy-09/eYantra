import React from 'react';

const AboutCIT = () => {
  const highlights = [
    { icon: '🎓', text: 'Affiliated to VTU, Belagavi' },
    { icon: '✅', text: 'Approved by AICTE, New Delhi' },
    { icon: '📍', text: 'Located in North Bangalore' },
    { icon: '💼', text: 'Industry-Ready Programs' },
    { icon: '🔬', text: 'State-of-the-Art Labs' },
    { icon: '👥', text: 'Experienced Faculty' },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-tech-blue-600 font-semibold text-sm tracking-wide uppercase">About the Institute</span>
              <div className="h-1 w-20 bg-tech-orange-500 mt-2 rounded-full"></div>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 font-poppins">
              Cambridge Institute of Technology
              <span className="block text-tech-blue-600 mt-2">North Campus</span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Cambridge Institute of Technology North Campus (CIT NC) is a premier engineering institution 
              committed to excellence in technical education and research. With a focus on innovation, 
              hands-on learning, and industry collaboration, CIT NC prepares students to become future-ready 
              engineers and technology leaders.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-tech-blue-300 hover:shadow-md transition-all duration-300"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-gray-700 font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-tech-blue-50 to-blue-100 rounded-3xl p-8 shadow-xl">
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-tech-orange-500 rounded-full opacity-10"></div>
              <div className="absolute bottom-4 left-4 w-32 h-32 bg-tech-blue-500 rounded-full opacity-10"></div>
              
              {/* Placeholder for Institute Image */}
              <div className="relative z-10 aspect-video bg-white rounded-2xl shadow-lg flex items-center justify-center overflow-hidden">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 bg-tech-blue-100 rounded-2xl flex items-center justify-center">
                    <svg className="w-12 h-12 text-tech-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">CIT North Campus</h3>
                  <p className="text-gray-600 text-sm">Excellence in Engineering Education</p>
                </div>
              </div>

              {/* Stats */}
              <div className="relative z-10 grid grid-cols-3 gap-4 mt-6">
                <div className="bg-white rounded-xl p-4 text-center shadow-md">
                  <div className="text-2xl font-bold text-tech-blue-600">15+</div>
                  <div className="text-xs text-gray-600 mt-1">Years</div>
                </div>
                <div className="bg-white rounded-xl p-4 text-center shadow-md">
                  <div className="text-2xl font-bold text-tech-blue-600">5000+</div>
                  <div className="text-xs text-gray-600 mt-1">Students</div>
                </div>
                <div className="bg-white rounded-xl p-4 text-center shadow-md">
                  <div className="text-2xl font-bold text-tech-blue-600">100+</div>
                  <div className="text-xs text-gray-600 mt-1">Faculty</div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-tech-orange-200 rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-tech-blue-200 rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCIT;
