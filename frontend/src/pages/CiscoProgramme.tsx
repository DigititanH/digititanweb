import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const programmes = [
  {
    title: "IT Essential",
    description: "Entry-level practical computer, troubleshooting, and support skills.",
    imageUrl: "/images/IT.png",
    detailsUrl: "/training/cisco/it-essential",
  },
  {
    title: "CCST",
    description: "Foundation certification path for technical support and networking roles.",
    imageUrl: "/images/picture3.png",
    detailsUrl: "/training/cisco/ccst",
  },
  {
    title: "CCNA",
    description: "Associate-level networking skills in routing, switching, and security.",
    imageUrl: "/images/picture4.png",
    detailsUrl: "/training/cisco/ccna",
  },
  {
    title: "Train the Trainer",
    description: "Instructor-focused track for delivering Cisco-aligned training.",
    imageUrl: "/images/Picture2.png",
    detailsUrl: "/training/cisco/train-the-trainer",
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
              Choose a Cisco training path below. Each programme now has its own
              dedicated page with separate information, requirements, inquiry, and
              apply options.
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              {programmes.map((programme) => (
                <div
                  key={programme.title}
                  className="card-elevated p-5 space-y-4 h-full flex flex-col"
                >
                  <h3 className="font-display text-lg font-semibold">
                    {programme.title}
                  </h3>
                  {programme.imageUrl ? (
                    <img
                      src={programme.imageUrl}
                      alt={`${programme.title} visual`}
                      className="w-full h-44 rounded-xl object-cover border border-primary/10"
                    />
                  ) : null}
                  <p className="text-sm text-muted-foreground">{programme.description}</p>
                  <div className="mt-auto">
                    <Link to={programme.detailsUrl}>
                      <Button variant="gold" size="sm">
                        View Programme
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CiscoProgrammePage;
