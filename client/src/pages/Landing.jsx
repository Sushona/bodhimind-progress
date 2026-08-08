/**
 * Landing Page - Hero Section Only
 * @module pages/Landing
 */

import React from 'react';
import Hero from '../components/landing/Hero';

const Landing = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="h-screen relative">
        <Hero />
      </section>
    </div>
  );
};

export default Landing;