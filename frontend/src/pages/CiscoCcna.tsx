import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CiscoCcnaPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-20 section-padding">
        <div className="container-tight">
          <div className="card-elevated p-8 md:p-12 space-y-8">
            <h1 className="font-display text-3xl md:text-5xl font-bold">
              Cisco CCNA
            </h1>

            <h2 className="font-display text-2xl font-semibold">
              What is Cisco CCNA?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              Cisco CCNA is a globally recognized associate-level certification
              pathway that develops core networking skills in routing, switching, IP
              services, security fundamentals, and network automation basics.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              It is ideal for learners progressing into network support, junior
              network engineering, and infrastructure operations roles.
            </p>

            <div className="mt-2">
              <h2 className="font-display text-xl font-semibold mb-3">
                CCNA Programme Snapshot
              </h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>- Routing and switching fundamentals</li>
                <li>- Network security basics</li>
                <li>- IP services and connectivity troubleshooting</li>
                <li>- Introductory network automation concepts</li>
              </ul>
            </div>

            <div className="mt-2">
              <h2 className="font-display text-xl font-semibold mb-3">Requirements</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>- Foundational IT/networking understanding (IT Essentials or equivalent)</li>
                <li>- Laptop or desktop access with internet connectivity</li>
                <li>- Commitment to practical labs and assessment preparation</li>
                <li>- Interest in networking and infrastructure careers</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="card-elevated p-5 space-y-4 h-full flex flex-col">
                <h3 className="font-display text-lg font-semibold">Cisco CCNA</h3>
                <img
                  src="/images/csa23.png"
                  alt="CCNA visual"
                  className="w-full h-72 rounded-xl object-contain bg-white border border-primary/10"
                />
                <div className="mt-auto flex gap-3">
                  <Link to="/training/inquiry?programme=Cisco%20CCNA">
                    <Button type="button" variant="outline" size="sm">
                      Inquiry
                    </Button>
                  </Link>
                  <a
                    href="https://forms.office.com/r/L499eyB2AY"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="gold" size="sm">
                      Apply
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CiscoCcnaPage;
