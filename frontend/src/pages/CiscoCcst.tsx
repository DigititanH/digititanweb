import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CiscoCcstPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-20 section-padding">
        <div className="container-tight">
          <div className="card-elevated p-8 md:p-12 space-y-8">
            <h1 className="font-display text-3xl md:text-5xl font-bold">
              Cisco CCST
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              Cisco Certified Support Technician (CCST) is an entry-level Cisco
              certification pathway that prepares learners for technical support and
              junior networking roles.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              It focuses on practical troubleshooting, basic networking operations,
              and professional support workflows used in real ICT environments.
            </p>

            <div className="mt-2">
              <h2 className="font-display text-xl font-semibold mb-3">Requirements</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>- Basic digital literacy and willingness to learn</li>
                <li>- Access to a laptop or desktop with stable internet</li>
                <li>- Commitment to complete classwork and practical tasks</li>
                <li>- Interest in IT support or networking careers</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="card-elevated p-5 space-y-4 h-full flex flex-col">
                <h3 className="font-display text-lg font-semibold">
                  Cisco Certified Support Technician (CCST) Training
                </h3>
                <img
                  src="/images/picture3.png"
                  alt="CCST visual"
                  className="w-full h-44 rounded-xl object-cover border border-primary/10"
                />
                <div className="mt-auto flex gap-3">
                  <Link to="/training/inquiry?programme=Cisco%20Certified%20Support%20Technician%20(CCST)%20Training">
                    <Button type="button" variant="outline" size="sm">
                      Inquiry
                    </Button>
                  </Link>
                  <a
                    href="/training/inquiry?programme=Cisco%20Certified%20Support%20Technician%20(CCST)%20Training"
                    target="_self"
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

export default CiscoCcstPage;
