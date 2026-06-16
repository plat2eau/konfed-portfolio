import Link from "next/link";

const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

const serviceLinks = [
  "Production",
  "Post-production",
  "Campaign Films",
  "Creator Content"
];

const socialLinks = ["Instagram", "YouTube", "LinkedIn"];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner page-container">
        <div className="site-footer__intro">
          <Link className="brand-mark brand-mark--footer" href="/">
            Konfed Media
          </Link>
          <p>
            Premium media production and post-production for brands, creators,
            artists, and digital campaigns.
          </p>
        </div>

        <div className="footer-links" aria-label="Footer links">
          <div>
            <h2>Navigation</h2>
            <nav aria-label="Footer navigation">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2>Services</h2>
            <ul>
              {serviceLinks.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Contact</h2>
            <ul>
              <li>Email placeholder</li>
              <li>WhatsApp placeholder</li>
            </ul>
          </div>

          <div>
            <h2>Social</h2>
            <ul>
              {socialLinks.map((social) => (
                <li key={social}>{social} placeholder</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="site-footer__copyright">
          Copyright &copy; {new Date().getFullYear()} Konfed Media. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
