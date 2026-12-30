import Link from "next/link";

export const metadata = {
  title: "Know Your Digital Rights",
  description: "CyberClause teaches people in Ghana about cybersecurity, data protection and the law in English and Twi. Explore 30 law flyers, play games and stay safer online.",
  alternates: { canonical: "/" }
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> Digital rights, made clear</p>
          <h1>Know your rights.<br /><em>Protect your digital life.</em></h1>
          <p className="hero-description">Know your digital rights. Spot the scams. Stay safe with practical, easy-to-understand guidance.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/laws">Explore the laws <span className="btn-arrow" aria-hidden="true">→</span></Link>
            <Link className="btn btn-secondary" href="/games">Play a game <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="hero-art" aria-label="CyberClause brand">
          <div className="logo-card"><img src="/cyberclause-logo.jpeg" alt="CyberClause logo" /></div>
          <span className="art-note">Digital rights, made clear</span>
        </div>
      </section>
      <section className="home-about">
        <h2>Safer online, together.</h2>
        <p>CyberClause is a team teaching people in Ghana about cybersecurity, data protection and the law, in English and Twi. Explore the laws, test your instincts with a game, and share what you learn.</p>
      </section>
      <section className="home-story" aria-labelledby="story-title">
        <div className="section-heading">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> WHY CYBERCLAUSE</p>
          <h2 id="story-title">The internet should feel easier to navigate.</h2>
          <p>Digital life brings opportunity. Knowing your rights and recognizing risks can help you take part with more confidence.</p>
        </div>
        <div className="story-grid">
          <article className="story-card">
            <span className="story-number">01</span>
            <h3>Our vision</h3>
            <p>A Ghana where everyone can use digital services with confidence and understand the rights that help protect them.</p>
          </article>
          <article className="story-card">
            <span className="story-number">02</span>
            <h3>Our aim</h3>
            <p>Make cybersecurity, data protection and the law more approachable with practical guidance in English and Twi.</p>
          </article>
          <article className="story-card">
            <span className="story-number">03</span>
            <h3>What inspires us</h3>
            <p>Phones and online services are part of everyday life, but the rules and risks can be hard to navigate. Useful knowledge should be easier to find before it is needed.</p>
          </article>
        </div>
      </section>
      <section className="home-group" aria-labelledby="group-title">
        <div>
          <p className="group-kicker">WHO WE ARE</p>
          <h2 id="group-title">Meet the six people behind CyberClause.</h2>
        </div>
        <div className="group-copy">
          <p>We are a six-person team teaching people in Ghana about cybersecurity, data protection and the law. Together, we make important topics clearer, so more people can spot scams, understand their digital rights and make informed choices.</p>
          <div className="group-actions">
            <Link className="btn btn-light" href="/team">Meet all six <span aria-hidden="true">→</span></Link>
            <Link className="group-text-link" href="/outreach">See our outreach <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <span className="group-stamp" aria-hidden="true">GH<br />+<br />TWI</span>
      </section>
    </>
  );
}
