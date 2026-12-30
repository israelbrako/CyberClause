import Link from "next/link";
import "./globals.css";
import SiteHeader from "./site-header";
export const metadata = {
  title: "CyberClause | Unwrap the Law",
  description: "Cybersecurity and data protection awareness in Ghana, in English and Twi.",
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
