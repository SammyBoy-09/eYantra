import React from 'react';

const EventDetails = () => {
  const schedule = [
    {
      day: 'Day 1',
      date: '30th October 2025',
      sessions: [
        { time: '9:00 AM - 10:00 AM', title: 'Registration & Inauguration', type: 'ceremony' },
        { time: '10:00 AM - 11:30 AM', title: 'Introduction to Embedded Systems', type: 'lecture' },
        { time: '11:30 AM - 11:45 AM', title: 'Tea Break', type: 'break' },
        { time: '11:45 AM - 1:00 PM', title: 'Microcontroller Programming Basics', type: 'lecture' },
        { time: '1:00 PM - 2:00 PM', title: 'Lunch Break', type: 'break' },
        { time: '2:00 PM - 4:00 PM', title: 'Hands-on Session: Arduino Programming', type: 'practical' },
        { time: '4:00 PM - 4:15 PM', title: 'Tea Break', type: 'break' },
        { time: '4:15 PM - 6:00 PM', title: 'Lab Work & Project Discussion', type: 'practical' },
      ]
    },
    {
      day: 'Day 2',
      date: '31st October 2025',
      sessions: [
        { time: '9:00 AM - 10:30 AM', title: 'Introduction to Robotics', type: 'lecture' },
        { time: '10:30 AM - 11:30 AM', title: 'Robot Design & Kinematics', type: 'lecture' },
        { time: '11:30 AM - 11:45 AM', title: 'Tea Break', type: 'break' },
        { time: '11:45 AM - 1:00 PM', title: 'Sensor Integration & Control Systems', type: 'lecture' },
        { time: '1:00 PM - 2:00 PM', title: 'Lunch Break', type: 'break' },
        { time: '2:00 PM - 4:30 PM', title: 'Hands-on: Building a Simple Robot', type: 'practical' },
        { time: '4:30 PM - 5:30 PM', title: 'Project Presentations & Discussion', type: 'practical' },
        { time: '5:30 PM - 6:00 PM', title: 'Valedictory & Certificate Distribution', type: 'ceremony' },
      ]
    }
  ];

  const highlights = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'No Registration Fee',
      description: 'Completely free for all participants'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      title: 'Certificate of Participation',
      description: 'Official certificates from CIT NC & E-Yantra'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: 'Learning Resources',
      description: 'Course materials and reference guides'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      title: 'Hands-on Training',
      description: 'Practical sessions with latest equipment'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Expert Faculty',
      description: 'Learn from industry professionals'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'First Come First Serve',
      description: 'Limited seats - Register early!'
    },
  ];

  const getSessionIcon = (type) => {
    switch (type) {
      case 'ceremony':
        return '🎉';
      case 'lecture':
        return '📚';
      case 'practical':
        return '⚙️';
      case 'break':
        return '☕';
      default:
        return '📌';
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <span className="text-tech-blue-600 font-semibold text-sm tracking-wide uppercase">Event Information</span>
            <div className="h-1 w-20 bg-tech-orange-500 mt-2 rounded-full mx-auto"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 font-poppins mt-4">
            Event Details & Schedule
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive two-day program covering both theory and practice
          </p>
        </div>

        {/* Event Highlights */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:shadow-xl hover:border-tech-blue-300 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-tech-blue-100 rounded-lg flex items-center justify-center text-tech-blue-600">
                  {highlight.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{highlight.title}</h3>
                  <p className="text-sm text-gray-600">{highlight.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Schedule */}
        <div className="grid lg:grid-cols-2 gap-8">
          {schedule.map((day, dayIndex) => (
            <div key={dayIndex} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
              {/* Day Header */}
              <div className="bg-gradient-to-r from-tech-blue-600 to-tech-blue-700 text-white px-6 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{day.day}</h3>
                    <p className="text-blue-100 mt-1">{day.date}</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <span className="text-3xl font-bold">{dayIndex + 1}</span>
                  </div>
                </div>
              </div>

              {/* Sessions */}
              <div className="p-6 space-y-4">
                {day.sessions.map((session, sessionIndex) => (
                  <div
                    key={sessionIndex}
                    className={`flex gap-4 p-4 rounded-lg border-2 transition-all duration-300 hover:shadow-md ${
                      session.type === 'break'
                        ? 'bg-gray-50 border-gray-200'
                        : session.type === 'ceremony'
                        ? 'bg-orange-50 border-tech-orange-200'
                        : session.type === 'practical'
                        ? 'bg-blue-50 border-tech-blue-200'
                        : 'bg-white border-gray-200'
                    }`}
                  >
                    <div className="flex-shrink-0 text-2xl">
                      {getSessionIcon(session.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900 text-sm">{session.title}</h4>
                      </div>
                      <p className="text-xs text-gray-600 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {session.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Important Note */}
        <div className="mt-12 bg-gradient-to-r from-tech-orange-50 to-orange-50 border-l-4 border-tech-orange-500 rounded-lg p-6 shadow-md">
          <div className="flex items-start gap-4">
            <svg className="w-6 h-6 text-tech-orange-600 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div>
              <h4 className="font-bold text-gray-900 mb-2">Important Information</h4>
              <ul className="space-y-1 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-tech-orange-600 mt-1">•</span>
                  <span>Please bring your laptop for hands-on sessions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-tech-orange-600 mt-1">•</span>
                  <span>Refreshments and lunch will be provided</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-tech-orange-600 mt-1">•</span>
                  <span>Certificates will be distributed on the final day</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-tech-orange-600 mt-1">•</span>
                  <span>Participation in all sessions is mandatory for certificate eligibility</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;
