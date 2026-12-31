"use client";

import Script from "next/script";

const videos = [
  {
    id: "1258936749",
    name: "Elyon Ampofo",
    title: "Elyon's Church Outreach",
    note: "Cybersecurity awareness session"
  },
  {
    id: "1258943474",
    name: "Israel Brako Nyarko",
    title: "Israel's Church Outreach",
    note: "Cybersecurity awareness session"
  },
  {
    id: "1258936748",
    name: "Ansong Brempong",
    title: "Brempong's Church Outreach",
    note: "Cybersecurity awareness session"
  },
  {
    id: "1258946314",
    name: "Gifty Wilson",
    title: "Gifty's Church Outreach",
    note: "Cybersecurity awareness session"
  }
];

const upcoming = [
  { name: "Christabel Yeboah", title: "Christabel's Church Outreach" },
  { name: "Datsa Gina",        title: "Gina's Church Outreach" }
];

export default function Outreach() {
  return (
    <>
      <Script src="https://player.vimeo.com/api/player.js" strategy="lazyOnload" />

      <section className="outreach-hero">
        <div className="outreach-hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> CYBERCLAUSE · OUTREACH</p>
          <h1>Taking the message<br /><em>to the community.</em></h1>
          <p>Each member of the CyberClause team visited their church to share practical guidance on cybersecurity, digital rights and staying safe online.</p>
        </div>
        <div className="outreach-hero-stat" aria-label="6 outreach sessions">
          <strong>6</strong>
          <span>sessions</span>
          <small>Across Ghana</small>
        </div>
      </section>

      <section className="outreach-grid-section" aria-labelledby="outreach-videos-title">
        <div className="outreach-section-head">
          <p className="outreach-kicker">WATCH THE SESSIONS</p>
          <h2 id="outreach-videos-title">Church outreach videos</h2>
          <p>Watch how each team member brought cybersecurity awareness to their own community.</p>
        </div>

        <div className="outreach-grid">
          {videos.map(v => (
            <article className="outreach-card" key={v.id}>
              <div className="outreach-video-wrap">
                <iframe
                  src={`https://player.vimeo.com/video/${v.id}?autopause=0&player_id=0&app_id=58479`}
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title={v.title}
                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                />
              </div>
              <div className="outreach-card-copy">
                <h3>{v.name}</h3>
                <p>{v.note}</p>
              </div>
            </article>
          ))}

          {upcoming.map(v => (
            <article className="outreach-card outreach-card-soon" key={v.name}>
              <div className="outreach-video-wrap outreach-video-placeholder">
                <span aria-hidden="true">▶</span>
                <p>Video coming soon</p>
              </div>
              <div className="outreach-card-copy">
                <h3>{v.name}</h3>
                <p>Cybersecurity awareness session</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
