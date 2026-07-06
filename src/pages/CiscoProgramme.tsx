import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ciscoTracks = [
  "Networking essentials and routing fundamentals",
  "Switching, wireless, and enterprise network design",
  "Cybersecurity foundations with Cisco-aligned labs",
  "Hands-on troubleshooting and real-world simulation exercises",
  "Certification preparation support for Cisco pathways",
];

const programmes = [
  {
    title: "Cisco Certified Support Technician (CCST) Training",
    description:
      "The Cisco Certified Support Technician (CCST) Training is a career-entry programme designed to equip participants with practical, job-ready technical skills in IT support and networking fundamentals.",
    applyUrl: "https://vtjv9n380k.preview.c24.airoapp.ai/",
  },
  {
    title: "Cisco FREE Online Instructor Training",
    description:
      "This programme is designed for aspiring and existing educators who want to teach technology with confidence and credibility.",
    pushButtonsDown: true,
    applyUrl: "https://3po94xs0fu.preview.c24.airoapp.ai/",
  },
];

const CiscoProgrammePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-20 section-padding">
        <div className="container-tight">
          <div className="card-elevated p-8 md:p-12 space-y-8">
            <h1 className="font-display text-3xl md:text-5xl font-bold">
              <span className="text-gradient">CISCO</span> Programme
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              Our Cisco programme equips learners with practical networking and
              security competencies through structured modules, guided labs, and
              certification-focused preparation.
            </p>

            <div>
              <h2 className="font-display text-2xl font-semibold mb-4">
                Learning focus
              </h2>
              <ul className="space-y-2 text-muted-foreground">
                {ciscoTracks.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold mb-4">
                Training Programmes
              </h2>
              <div className="grid md:grid-cols-3 gap-5">
                {programmes.map((programme) => (
                  <div
                    key={programme.title}
                    className="card-elevated p-5 space-y-4 h-full flex flex-col"
                  >
                    <h3 className="font-display text-lg font-semibold">
                      {programme.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {programme.description}
                    </p>
                    <div
                      className={`${
                        programme.pushButtonsDown ? "mt-auto pt-12" : ""
                      }`}
                    >
                      <div className="flex gap-3">
                        <Link
                          to={`/training/inquiry?programme=${encodeURIComponent(programme.title)}`}
                        >
                          <Button type="button" variant="outline" size="sm">
                            Inquiry
                          </Button>
                        </Link>
                        {programme.applyUrl ? (
                          <a
                            href={programme.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button variant="gold" size="sm">
                              Apply
                            </Button>
                          </a>
                        ) : (
                          <Link to="/contact">
                            <Button variant="gold" size="sm">
                              Apply
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CiscoProgrammePage;
