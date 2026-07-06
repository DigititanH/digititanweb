import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CiscoItEssentialPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-20 section-padding">
        <div className="container-tight">
          <div className="card-elevated p-8 md:p-12 space-y-8">
            <h1 className="font-display text-3xl md:text-5xl font-bold">
              Cisco IT Essentials
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              Cisco IT Essentials is an entry-level programme designed for learners
              who want practical computer hardware, software, troubleshooting, and
              basic networking skills for real-world IT support roles.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              The programme combines guided theory with practical lab activities so
              participants build confidence in assembling PCs, maintaining systems,
              resolving common technical issues, and supporting users in workplace
              environments.
            </p>

            <div className="mt-2">
              <h2 className="font-display text-xl font-semibold mb-3">Requirements</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>- Basic computer literacy and willingness to learn</li>
                <li>- Access to a laptop or desktop for learning activities</li>
                <li>- Reliable internet connection for online modules and assessments</li>
                <li>- Commitment to attend sessions and complete practical tasks</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="card-elevated p-5 space-y-4 h-full flex flex-col">
                <h3 className="font-display text-lg font-semibold">IT Essential</h3>
                <img
                  src="/images/IT.png"
                  alt="IT Essential visual"
                  className="w-full h-44 rounded-xl object-cover border border-primary/10"
                />
                <div className="mt-auto flex gap-3">
                  <Link to="/training/inquiry?programme=IT%20Essential">
                    <Button type="button" variant="outline" size="sm">
                      Inquiry
                    </Button>
                  </Link>
                  <a
                    href="/training/inquiry?programme=IT%20Essential"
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

export default CiscoItEssentialPage;
