import React from 'react';

const AboutEYantra = () => {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'Innovation Hub',
      description: 'Fostering creativity and innovation in embedded systems and robotics'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: 'Knowledge Sharing',
      description: 'Spreading awareness about cutting-edge technologies across India'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Skill Development',
      description: 'Empowering educators and students with practical skills'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Hands-on Learning',
      description: 'Practical approach to embedded systems and robotics education'
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Visual Element - Left Side */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              {/* Main Card */}
              <div className="relative bg-gradient-to-br from-tech-blue-600 to-tech-blue-700 rounded-3xl p-8 text-white shadow-2xl">
                {/* E-Yantra Logo Placeholder */}
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl">
                    <span className="text-3xl font-bold text-tech-blue-600">eY</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4">E-Yantra Project</h3>
                <p className="text-blue-100 mb-6 leading-relaxed">
                  An initiative by the Ministry of Education (MoE) and hosted at IIT Bombay
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="text-3xl font-bold">10+</div>
                    <div className="text-blue-100 text-sm mt-1">Years of Impact</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="text-3xl font-bold">500+</div>
                    <div className="text-blue-100 text-sm mt-1">Institutes Reached</div>
                  </div>
                </div>

                {/* Robot Icon */}
                <div className="absolute -bottom-4 -right-4 opacity-20">
                  <svg className="w-32 h-32 text-white" viewBox="0 0 200 200" fill="currentColor">
                    <circle cx="100" cy="60" r="30"/>
                    <rect x="75" y="90" width="50" height="60" rx="5"/>
                    <rect x="60" y="100" width="15" height="40" rx="3"/>
                    <rect x="125" y="100" width="15" height="40" rx="3"/>
                    <rect x="80" y="150" width="15" height="35" rx="3"/>
                    <rect x="105" y="150" width="15" height="35" rx="3"/>
                  </svg>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-tech-orange-500 text-white px-6 py-3 rounded-full shadow-xl transform rotate-3">
                <div className="text-sm font-bold">IIT Bombay</div>
              </div>

              {/* Decorative Circles */}
              <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-tech-blue-300 rounded-full opacity-30 blur-xl"></div>
            </div>
          </div>

          {/* Content - Right Side */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="inline-block">
              <span className="text-tech-blue-600 font-semibold text-sm tracking-wide uppercase">About E-Yantra</span>
              <div className="h-1 w-20 bg-tech-orange-500 mt-2 rounded-full"></div>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 font-poppins leading-tight">
              Empowering Education Through
              <span className="block gradient-text mt-2">Robotics & Innovation</span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              E-Yantra is a pioneering robotics outreach program funded by the Ministry of Education (MoE) 
              and hosted at the Indian Institute of Technology Bombay. The program aims to create a 
              skilled workforce in embedded systems and robotics by training students and faculty across India.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Through competitions, workshops, and faculty development programs, E-Yantra promotes 
              learning by doing and helps institutions establish modern robotics and embedded systems laboratories.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group p-5 bg-white rounded-xl border border-gray-200 hover:border-tech-blue-400 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-tech-blue-100 rounded-lg flex items-center justify-center text-tech-blue-600 group-hover:bg-tech-blue-600 group-hover:text-white transition-colors">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutEYantra;
