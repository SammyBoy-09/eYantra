import React from 'react';
import Hero from './components/Hero';
import AboutCIT from './components/AboutCIT';
import AboutEYantra from './components/AboutEYantra';
import OrganizingTeam from './components/OrganizingTeam';
import EventDetails from './components/EventDetails';
import Registration from './components/Registration';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <AboutCIT />
      <AboutEYantra />
      <OrganizingTeam />
      <EventDetails />
      <Registration />
      <Footer />
    </div>
  );
}

export default App;

