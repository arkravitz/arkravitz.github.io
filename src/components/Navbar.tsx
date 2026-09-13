import React from 'react';

export default function Navbar() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <a href="#top" className="brand-mark" aria-label="A KRAVITZ home">A KRAVITZ</a>
      <div className="site-nav-links"><a href="#music">Music</a><a href="#about">About</a><a href="#contact">Collaborate</a></div>
    </nav>
  );
}
