import React from 'react';

const streaming = [
  { name: 'Spotify', url: 'https://open.spotify.com/artist/42l1bkQwYGfGjIEj2LMGEn' },
  { name: 'Apple Music', url: 'https://music.apple.com/us/artist/a-kravitz/404363729' },
  { name: 'YouTube Music', url: 'https://music.youtube.com/channel/UCJ8tS4lATNUpJiFM7MWbycg' },
  { name: 'SoundCloud', url: 'https://soundcloud.com/akravitzmusic' },
];
const socials = [
  { name: 'Instagram', url: 'https://www.instagram.com/akravitzmusic' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@akravitzmusic' },
  { name: 'YouTube', url: 'https://www.youtube.com/@akravitzmusic' },
];

export default function Music() {
  return (
    <section id="music" className="content-section music-section" aria-labelledby="music-title">
      <div className="section-heading"><p className="eyebrow">Music & videos</p><h2 id="music-title">Find me here.</h2></div>
      <div className="platform-groups">
        <div><h3>Stream</h3><div className="platform-list">{streaming.map(p => <a className="platform-link" key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"><span>{p.name}</span><span aria-hidden="true">↗</span></a>)}</div></div>
        <div><h3>Follow <span className="platform-handle">@akravitzmusic</span></h3><div className="platform-list">{socials.map(p => <a className="platform-link" key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"><span>{p.name}</span><span aria-hidden="true">↗</span></a>)}</div></div>
      </div>
    </section>
  );
}
