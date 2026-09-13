import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Music from './components/Music';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Music />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
