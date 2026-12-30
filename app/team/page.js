const team = [
  {
    name: "Ampofo Elyon Kobby Senam",
    initials: "AE",
    image: "/elyon-ampofo.jpg",
    imagePosition: "center top",
    imageScale: 1.2,
    role: "Project Lead & Web Developer",
    bio: "Elyon keeps the project on schedule, coordinates with partners, and builds and maintains the CyberClause web app. He also helps secure the team's accounts.",
    linkedin: "https://www.linkedin.com/in/elyon-ampofo-b4b80b231"
  },
  {
    name: "Christabel Yeboah",
    initials: "CY",
    image: "/christabel-yeboah-updated.jpeg",
    imagePosition: "center 20%",
    role: "Content Lead",
    bio: "Christabel writes captions and updates the English flyers, helping present CyberClause's information in a clear, accessible way.",
    linkedin: "https://www.linkedin.com/in/christabel-gyamfuaa-876272415"
  },
  {
    name: "Israel Brako Nyarko",
    initials: "IN",
    image: "/israel-brako-nyarko.jpeg",
    imagePosition: "center 100%",
    imageScale: 1.35,
    role: "Social Media & Community Lead",
    bio: "Israel manages daily social posts, responds to community comments, and tracks engagement to help the team understand how its outreach is performing.",
    linkedin: "https://www.linkedin.com/in/israel-brako-nyarko-b6112b444"
  },
  {
    name: "Ansong Brempong",
    initials: "AB",
    image: "/ansong-brempong.jpeg",
    imagePosition: "center 30%",
    role: "Design & Video Lead",
    bio: "Ansong coordinates the project's visual materials and films and edits videos for CyberClause's outreach.",
    linkedin: "https://www.linkedin.com/in/brempong-ansong-b8660835b"
  },
  {
    name: "Gifty Wilson",
    initials: "GW",
    image: "/gifty-wilson.jpeg",
    imagePosition: "center 50%",
    imageFit: "contain",
    role: "Twi Language Lead",
    bio: "Gifty translates and proofreads the team's Twi materials to help ensure they are clear and accurate.",
    linkedin: "https://www.linkedin.com/in/gifty-wilson-b00912364"
  },
  {
    name: "Datsa Gina",
    initials: "DG",
    image: "/datsa-gina.jpeg",
    imagePosition: "center 20%",
    role: "Legal & Research Lead",
    bio: "Datsa reviews the legal research behind CyberClause's materials, checking each law, section number, and summary for accuracy.",
    linkedin: "https://www.linkedin.com/in/datsagina"
  }
];

export default function Team() {
  return (
    <>
      <section className="team-intro">
        <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> THE PEOPLE BEHIND CYBERCLAUSE</p>
        <h1>Meet the team</h1>
        <p>We are six people working to make cybersecurity, data protection and the law easier to understand in Ghana. Get to know the team and connect with members on LinkedIn.</p>
      </section>
      <div className="team-grid">
        {team.map(member => (
          <article className="team-card" key={member.linkedin}>
            <div className="team-portrait">
              {member.image
                ? <img src={member.image} alt={member.name} style={{
                    objectPosition: member.imagePosition,
                    objectFit: member.imageFit,
                    transform: member.imageScale ? `scale(${member.imageScale})` : undefined
                  }} />
                : <span aria-hidden="true">{member.initials}</span>}
            </div>
            <h2>{member.name}</h2>
            <p className="team-role">{member.role}</p>
            <p className="team-bio">{member.bio}</p>
            <a className="team-link" href={member.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn profile <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
