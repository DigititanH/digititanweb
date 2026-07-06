import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const skills = [
  "Networking fundamentals",
  "Cybersecurity and digital protection",
  "Cloud and infrastructure basics",
  "IT support and systems administration",
  "Emerging 4IR technologies",
];

const programmeIntegrations = [
  "Certification pathways",
  "Structured competitions",
  "Internship and employment pipelines",
  "Industry exposure and partnerships",
];

const outcomes = [
  "Talent is identified.",
  "Skills are sharpened.",
  "Confidence is built.",
  "Careers are launched.",
];

const DigititanEduTechPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-20 section-padding">
        <div className="container-tight">
          <div className="card-elevated p-8 md:p-12 space-y-8">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="space-y-6">
                <h1 className="font-display text-3xl md:text-5xl font-bold">
                  Village <span className="text-gradient">NetAcad Programme</span>
                </h1>

                <h2 className="font-display text-2xl font-semibold">
                  Connecting Communities. Building Digital Futures.
                </h2>

                <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
                  The Village NetAcad Programme by Digititan Holdings is a bold national
                  digital skills movement designed to bring world-class networking and
                  cybersecurity training directly into local communities.
                </p>

                <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
                  This is not just another training programme - it is a structured
                  pathway from village to vocation.
                </p>

                <div>
                  <h2 className="font-display text-2xl font-semibold mb-4">
                    Built around globally recognized certifications and hands-on,
                    lab-based learning, Village NetAcad equips young people with
                    practical skills in:
                  </h2>
                  <ul className="space-y-2 text-muted-foreground">
                    {skills.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl p-3 mt-16 md:mt-24">
                <img
                  src="/images/picture3.png"
                  alt="Village NetAcad picture 3"
                  className="w-full h-64 md:h-80 object-cover rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold">
                From Grassroots to Global Standards
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The programme establishes community-based academies that serve as
                digital hubs - spaces where ambition meets opportunity. Learners
                gain access to industry-aligned curriculum, examination
                preparation, mentorship, and real-world project experience.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                But the journey does not stop at training.
              </p>
              <p className="text-muted-foreground font-medium">
                Village NetAcad integrates:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                {programmeIntegrations.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                The result? Young people who are not only digitally literate - but
                professionally ready.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold">Why It Matters</h2>
              <p className="text-muted-foreground leading-relaxed">
                South Africa's digital economy is growing rapidly, yet many
                communities remain disconnected from opportunity. Village NetAcad
                bridges that gap by decentralising access to high-demand tech skills
                and positioning youth to participate meaningfully in the digital
                marketplace.
              </p>
              <h3 className="font-display text-xl font-semibold">It is where:</h3>
              <ul className="space-y-2 text-muted-foreground">
                {outcomes.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                The future of connectivity starts at community level.
              </p>
              <p className="text-primary font-medium">
                Village NetAcad is building that future - one academy at a time.
              </p>
            </div>

            <div className="rounded-2xl min-h-[280px] p-3">
              <img
                src="/images/Picture2.png"
                alt="Village NetAcad picture 2"
                className="w-full h-full min-h-[260px] object-cover rounded-xl"
              />
            </div>

            <div className="mt-10">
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

export default DigititanEduTechPage;
