import React from 'react';
import HeroWithSpline from './components/HeroWithSpline';
import AboutCITEnhanced from './components/AboutCITEnhanced';
import AboutEYantraEnhanced from './components/AboutEYantraEnhanced';
import OrganizingTeamEnhanced from './components/OrganizingTeamEnhanced';
import EventDetailsEnhanced from './components/EventDetailsEnhanced';
import RegistrationEnhanced from './components/RegistrationEnhanced';
import FooterEnhanced from './components/FooterEnhanced';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroWithSpline />
      <AboutCITEnhanced />
      <AboutEYantraEnhanced />
      <OrganizingTeamEnhanced />
      <EventDetailsEnhanced />
      <FooterEnhanced />
    </div>
  );
}

export default App;

