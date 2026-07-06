import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const focusAreas = [
  "Digital Skills Development",
  "Community-Based Learning Hubs",
  "Industry-Recognised Certifications",
  "Youth Empowerment",
  "Inclusion and Diversity",
  "Entrepreneurship & Innovation",
  "Public-Private Partnerships",
  "Job Creation & Economic Participation",
];

const VillageNetAcadPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-20 section-padding">
        <div className="container-tight">
          <div className="card-elevated p-8 md:p-12 space-y-8">
            <h1 className="font-display text-3xl md:text-5xl font-bold">
              Village <span className="text-gradient">NetAcad</span>
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              Village NetAcad is a dedicated digital-skills landing hub focused on
              community impact, practical Cisco-aligned training, and clear
              pathways into real career opportunities.
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="card-elevated p-5 space-y-4 h-full">
                <h2 className="font-display text-xl font-semibold">
                  Programme Focus
                </h2>
                <ul className="space-y-2 text-muted-foreground">
                  {focusAreas.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
                <p className="text-muted-foreground pt-2">
                  For more information contact:
                </p>
                <ul className="space-y-1 text-muted-foreground">
                  <li>- Name: Ompha Ratshivhadelo</li>
                  <li>- Email: omphar@digititan.co.za</li>
                  <li>- Phone: 0713854184</li>
                </ul>
              </div>

              <div className="card-elevated p-5 space-y-4 h-full">
                <h2 className="font-display text-xl font-semibold">
                  Village Netacad Academy registration
                </h2>
                <p className="text-muted-foreground">
                  Digititan ASC registration gives schools, community hubs, and
                  learners direct access to structured digital-skills onboarding,
                  guided programme support, and clear pathways to certification
                  and employability outcomes.
                </p>
                <img
                  src="/images/SASC.png"
                  alt="Digititan SASC"
                  className="w-full h-52 rounded-xl object-cover border border-primary/10"
                />
                <div className="flex flex-wrap gap-3">
                  <Button asChild variant="gold">
                    <a
                      href="https://forms.office.com/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAO__oJs_XlUMlc0REVGOUVBSVowUkdZVDlDOTlCQjBOTC4u"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Register Your Academy
                    </a>
                  </Button>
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

export default VillageNetAcadPage;
