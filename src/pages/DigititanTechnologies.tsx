import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const differentiators = [
  "Industry-Aligned Learning - Curriculum shaped by real market needs and emerging 4IR technologies.",
  "Innovation Labs - Robotics, coding, digital design, engineering prototyping, and creative media production.",
  "Creativity Meets Technology - Where artistic thinking powers technological solutions.",
  "Entrepreneurship Pathways - Students do not just learn skills; they learn how to build ideas into ventures.",
  "Career-Ready Outcomes - Clear pathways into tech careers, innovation hubs, and further specialization.",
];

const outcomes = [
  "Coders become creators.",
  "Designers become innovators.",
  "Engineers become problem-solvers.",
  "Dreamers become founders.",
];

const DigititanTechnologiesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-20 section-padding">
        <div className="container-tight">
          <div className="card-elevated p-8 md:p-12 space-y-10">
            <h1 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6">
              STEAM <span className="text-gradient">COLLEGE</span>
            </h1>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="space-y-5">
                <h2 className="font-display text-2xl md:text-3xl font-semibold">
                  Where Innovation Meets Opportunity
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  The STEAM College Project by Digititan Holdings is a bold education
                  movement designed to unlock the full creative and technical
                  potential of young people. Built around Science, Technology,
                  Engineering, Arts and Design, and Mathematics, STEAM College goes
                  beyond traditional learning - it transforms curiosity into
                  real-world capability.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  This is not theory-driven education. It is hands-on,
                  project-based, and future-focused.
                </p>
              </div>

              <div className="rounded-2xl min-h-[300px] p-3">
                <img
                  src="/images/Picture1.jpg"
                  alt="STEAM College picture 1"
                  className="w-full h-full min-h-[280px] object-cover rounded-xl"
                />
              </div>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-2xl font-semibold mb-4">
                What Makes STEAM College Different?
              </h2>
              <ul className="space-y-3 text-muted-foreground">
                {differentiators.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold">
                More Than a College - A Launchpad
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                STEAM College is designed to identify talent early, nurture it
                intentionally, and position learners for high-impact careers in
                digital and innovation-driven industries. Every module, lab, and
                competition is structured to build confidence, critical thinking,
                collaboration, and leadership.
              </p>
              <h3 className="font-display text-xl font-semibold">
                It is a space where:
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                {outcomes.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                The future will belong to those who can think across disciplines.
                STEAM College is building that future - one innovator at a time.
              </p>
              <p className="text-primary font-medium">
                Curious about how it works? The journey is just beginning.
              </p>
            </div>

            <div className="rounded-2xl min-h-[380px] p-3">
              <img
                src="/images/picture4.png"
                alt="STEAM College picture 2"
                className="w-full h-full min-h-[360px] object-cover rounded-xl"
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

export default DigititanTechnologiesPage;
