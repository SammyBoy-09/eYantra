import React from 'react';

const OrganizingTeam = () => {
  const chiefPatrons = [
    {
      name: 'Dr. A. Muthappa',
      role: 'Chairman, CIT Group of Institutions',
      category: 'Chief Patron'
    },
    {
      name: 'Dr. N. M. Sharath Kumar',
      role: 'Principal, CIT North Campus',
      category: 'Chief Patron'
    }
  ];

  const committee = [
    {
      name: 'Dr. Veeresh Pujari',
      role: 'Head of Department, ECE',
      icon: '👤'
    },
    {
      name: 'Prof. Rajesh Kumar',
      role: 'Coordinator, FDP Programme',
      icon: '👤'
    },
    {
      name: 'Dr. Priya Sharma',
      role: 'Faculty, Embedded Systems',
      icon: '👤'
    },
    {
      name: 'Prof. Anil Reddy',
      role: 'Faculty, Robotics',
      icon: '👤'
    },
    {
      name: 'Dr. Sneha Patil',
      role: 'Technical Coordinator',
      icon: '👤'
    },
    {
      name: 'Prof. Karthik M',
      role: 'Logistics Coordinator',
      icon: '👤'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <span className="text-tech-blue-600 font-semibold text-sm tracking-wide uppercase">Meet the Team</span>
            <div className="h-1 w-20 bg-tech-orange-500 mt-2 rounded-full mx-auto"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 font-poppins mt-4">
            Organizing Team
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Dedicated faculty and staff working together to make this FDP a success
          </p>
        </div>

        {/* Chief Patrons */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Chief Patrons</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {chiefPatrons.map((patron, index) => (
              <div
                key={index}
                className="relative group"
              >
                <div className="relative bg-gradient-to-br from-tech-blue-50 to-blue-50 rounded-2xl p-8 border-2 border-tech-blue-200 hover:border-tech-blue-400 transition-all duration-300 hover:shadow-xl">
                  {/* Badge */}
                  <div className="absolute -top-3 left-6 bg-tech-orange-500 text-white px-4 py-1 rounded-full text-xs font-semibold shadow-md">
                    {patron.category}
                  </div>
                  
                  {/* Avatar */}
                  <div className="flex items-center gap-6 mb-4">
                    <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-tech-blue-500 to-tech-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                      {patron.name.charAt(4)}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-1">{patron.name}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{patron.role}</p>
                    </div>
                  </div>

                  {/* Decorative Element */}
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-tech-blue-200 rounded-tl-full opacity-20"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Organizing Committee */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Organizing Committee</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {committee.map((member, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl border-2 border-gray-200 hover:border-tech-blue-400 p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center text-2xl group-hover:from-tech-blue-500 group-hover:to-tech-blue-600 transition-all duration-300">
                    <span className="group-hover:grayscale-0 filter grayscale">
                      {member.icon}
                    </span>
                  </div>
                  
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 mb-1 group-hover:text-tech-blue-600 transition-colors">
                      {member.name}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Hover Line */}
                <div className="mt-4 h-1 bg-gradient-to-r from-tech-blue-500 to-tech-orange-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-6 py-3 rounded-full border border-blue-200">
            <svg className="w-5 h-5 text-tech-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span className="text-sm text-gray-700">
              For any queries, please contact the organizing committee
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrganizingTeam;
