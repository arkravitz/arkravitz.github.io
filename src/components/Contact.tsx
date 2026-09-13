import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="section-heading"><p className="eyebrow">Collaborate</p><h2 id="contact-title">Let’s work on music.</h2></div>
      <div className="contact-copy">
        <p>I’d like to hear from other artists and producers. I’m also interested in working with filmmakers on music videos.</p>
        <p>Send me something you’ve made and tell me what you’re thinking. A rough idea is enough to start a conversation.</p>
        <a className="contact-email" href="mailto:akravitzmusic@gmail.com">akravitzmusic@gmail.com <span aria-hidden="true">↗</span></a>
        <a className="text-link" href="https://www.instagram.com/akravitzmusic" target="_blank" rel="noopener noreferrer">Or message me on Instagram <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
