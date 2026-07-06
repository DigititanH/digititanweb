import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const offerings = [
  "Strategic Property Development - Identifying high-potential locations and transforming them into modern, functional spaces designed for long-term value.",
  "Commercial & Innovation Spaces - Developing properties that support businesses, training centres, and digital hubs - enabling productivity and growth.",
  "Investment-Focused Thinking - Every project is driven by sustainability, smart planning, and long-term return on investment.",
];

const DigititanPropertiesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-20 section-padding">
        <div className="container-tight">
          <div className="card-elevated p-8 md:p-12 space-y-8">
            <h1 className="font-display text-3xl md:text-5xl font-bold">
              <span className="text-gradient">Digititan Properties</span>
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              Building Spaces. Creating Possibilities.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              Digititan Properties is the real estate arm of Digititan Holdings -
              focused on developing and managing spaces that unlock opportunity.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              We do not just deal with property. We create environments where
              people can learn, work, and grow.
            </p>

            <div className="grid md:grid-cols-[1fr_auto] gap-6 items-start">
              <div>
                <h2 className="font-display text-2xl font-semibold mb-4">
                  What We Do
                </h2>
                <ul className="space-y-2 text-muted-foreground">
                  {offerings.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </div>
              <div className="w-full md:w-auto flex md:justify-end">
                <div className="w-[28rem] h-72 rounded-xl overflow-hidden">
                  <img
                    src="/images/picture15.png"
                    alt="Digititan Properties picture 15"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div>
              <Link to="/services">
                <Button variant="gold" size="lg">Back to Services</Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DigititanPropertiesPage;
