import Link from "next/link";
import "./globals.css";
import SiteHeader from "./site-header";
export const metadata = {
  title: {
    default: "CyberClause | Digital Rights Made Clear",
    template: "%s | CyberClause"
  },
  description: "CyberClause helps people in Ghana understand cybersecurity, data protection and the law — in English and Twi. Explore 30 law flyers, play scam-spotting games, and know your digital rights.",
  keywords: ["cyber clause", "CyberClause", "cybersecurity Ghana", "data protection Ghana", "digital rights Ghana", "cyber law Ghana", "Act 843", "Act 1038", "online safety Ghana", "cyber awareness Twi"],
  authors: [{ name: "CyberClause" }],
  metadataBase: new URL("https://cyberclause.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://cyberclause.com",
    siteName: "CyberClause",
    title: "CyberClause | Digital Rights Made Clear",
    description: "CyberClause helps people in Ghana understand cybersecurity, data protection and the law — in English and Twi.",
    images: [{ url: "/cyberclause-logo.jpeg", width: 800, height: 800, alt: "CyberClause logo" }]
  },
  twitter: {
    card: "summary",
    title: "CyberClause | Digital Rights Made Clear",
    description: "CyberClause helps people in Ghana understand cybersecurity, data protection and the law — in English and Twi."
  },
  icons: { icon: "/cyberclause-logo.jpeg" }
};
export default function Layout({ children }) {
  return (<html lang="en"><body>
    <SiteHeader />
    <main>{children}</main>
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-intro">
          <Link className="footer-logo" href="/">CyberClause</Link>
          <p>Unwrap the law. Make safer moves online.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/laws">Unwrap the Law</Link>
          <Link href="/games">Play a game</Link>
          <Link href="/outreach">Outreach</Link>
          <Link href="/team">Our team</Link>
        </nav>
        <div className="footer-help">
          <p className="footer-label">NEED TO REPORT A CYBER INCIDENT?</p>
          <a className="footer-hotline" href="tel:292">
            <span>Call or text</span><strong>292</strong><span aria-hidden="true">↗</span>
          </a>
          <a className="footer-report" href="https://www.csa.gov.gh/cert-gh.php" target="_blank" rel="noopener noreferrer">
            Report to Ghana's Cyber Security Authority <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>General awareness, not legal advice.</p>
        <span>CyberClause · Ghana</span>
      </div>
    </footer>
  </body></html>);
}
