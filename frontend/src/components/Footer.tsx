import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const onlineStoreUrl = "https://shop.digititan.co.za/";

  const footerLinks = {
    company: [
      { name: "About Us", to: "/about" },
      { name: "Services", to: "/services" },
      { name: "Partners", to: "/partners" },
      { name: "NedAcad village", to: "/services" },
      { name: "Training course", to: "/services" },
      { name: "Online Store", href: onlineStoreUrl },
      { name: "Contact", to: "/contact" },
    ],
    services: [
      { name: "Digititan Technologies", to: "/services/digititan-technologies" },
      { name: "Digititan EduTech", to: "/services/digititan-edutech" },
      { name: "Digititan Properties", to: "/services/digititan-properties" },
    ],
  };

  return (
    <footer className="bg-primary text-white">
      <div className="container-tight section-padding !py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="h-16 w-16 rounded-full overflow-hidden bg-white flex items-center justify-center p-1.5 border border-white/20">
                <img
                  src="/images/logo.png"
                  alt="Digititan Holdings Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Digititan <span className="text-emerald-200">Holdings</span>
              </span>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed">
              Building Africa's technological tomorrow through innovation and
              sustainable development.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  {"href" in link ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-emerald-200 transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.to}
                      className="text-white/80 hover:text-emerald-200 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-white/80 hover:text-emerald-200 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/80 text-sm">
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
                className="text-white/80 hover:text-emerald-200 transition-colors text-sm"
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