import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const onlineStoreUrl = "https://shop.digititan.co.za/";

  const footerLinks = {
    company: [
      { name: "About Us", to: "/about" },
      { name: "Services", to: "/services" },
      { name: "Partners", to: "/partners" },
      { name: "Village NetAcad", to: "/training/village-netacad" },
      { name: "CISCO", to: "/training/cisco" },
      { name: "Contact", to: "/contact" },
    ],
    services: [
      { name: "Digititan Technologies", to: "/services/digititan-technologies" },
      { name: "Digititan EduTech", to: "/services/digititan-edutech" },
      { name: "Digititan Properties", to: "/services/digititan-properties" },
      { name: "Online Store", href: onlineStoreUrl, external: true },
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
    ],
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container-tight section-padding !py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="h-16 w-16 rounded-full overflow-hidden bg-white flex items-center justify-center p-1.5">
                <img
                  src="/images/logo.png"
                  alt="Digititan Holdings Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-display font-bold text-xl text-foreground">
                Digititan <span className="text-primary">Holdings</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Building Africa's technological tomorrow through innovation and
              sustainable development.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.to}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Digititan Holdings (PTY) LTD. All rights reserved.
          </p>
          <div className="flex gap-6">
            {[
              { name: "Facebook", url: "https://www.facebook.com/DigititanAfrica/" },
              { name: "LinkedIn", url: "https://www.linkedin.com/company/digititanholdings/" },
              { name: "Instagram", url: "https://www.instagram.com/digititanafrica/" },
              { name: "TikTok", url: "https://www.tiktok.com/@digititan6?_r=1&_t=ZS-93yBc5jkJvd" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;