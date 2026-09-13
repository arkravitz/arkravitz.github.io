import React from 'react';

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Independent artist & producer / Los Angeles</p>
        <h1 className="hero-title">A KRAVITZ</h1>
        <p className="hero-text">I make original music and produce. Listen here, or get in touch if you’d like to work on something together.</p>
        <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        <div className="hero-socials" aria-label="Social media">
          <a href="https://www.instagram.com/akravitzmusic" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.tiktok.com/@akravitzmusic" target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href="https://www.youtube.com/@akravitzmusic" target="_blank" rel="noopener noreferrer">YouTube</a>
        </div>
      </div>
      <div className="featured-music">
        <div className="player-heading"><h2>Listen</h2><a href="https://open.spotify.com/artist/42l1bkQwYGfGjIEj2LMGEn" target="_blank" rel="noopener noreferrer">Open Spotify <span aria-hidden="true">↗</span></a></div>
        <iframe title="A KRAVITZ on Spotify" src="https://open.spotify.com/embed/artist/42l1bkQwYGfGjIEj2LMGEn?utm_source=generator" width="100%" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
      </div>
    </section>
  );
}
