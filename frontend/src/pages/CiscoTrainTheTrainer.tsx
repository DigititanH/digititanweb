import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CiscoTrainTheTrainerPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-20 section-padding">
        <div className="container-tight">
          <div className="card-elevated p-8 md:p-12 space-y-8">
            <h1 className="font-display text-3xl md:text-5xl font-bold">
              Cisco Train the Trainer
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              Cisco Train the Trainer is designed for educators, facilitators, and
              technical mentors who want to deliver Cisco-aligned learning with
              confidence, structure, and practical classroom methods.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              The programme strengthens instructor readiness in curriculum delivery,
              learner support, lab facilitation, and assessment guidance.
            </p>

            <div className="mt-2">
              <h2 className="font-display text-xl font-semibold mb-3">
                Training Information
              </h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  - Learn how to deliver Cisco-aligned courses using structured lesson
                  plans and practical lab sessions.
                </li>
                <li>
                  - Build facilitation skills for online and in-person classes,
                  including learner engagement and classroom management.
                </li>
                <li>
                  - Practice assessment and feedback methods to support student
                  progress and certification readiness.
                </li>
                <li>
                  - Access instructor resources and guidance to run high-quality
                  training sessions with confidence.
                </li>
              </ul>
            </div>

            <div className="mt-2">
              <h2 className="font-display text-xl font-semibold mb-3">
                Requirements to Be a Trainer
              </h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  - Teaching, mentoring, or facilitation interest/experience.
                </li>
                <li>- Good communication and learner support skills.</li>
                <li>
                  - Basic networking and IT literacy (Cisco course background is an
                  advantage).
                </li>
                <li>- Access to a laptop/desktop and stable internet connection.</li>
                <li>- Commitment to complete all instructor training activities.</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="card-elevated p-5 space-y-4 h-full flex flex-col">
                <h3 className="font-display text-lg font-semibold">
                  Cisco FREE Online Instructor Training
                </h3>
                <img
                  src="/images/Picture2.png"
                  alt="Train the Trainer visual"
                  className="w-full h-44 rounded-xl object-cover border border-primary/10"
                />
                <p className="text-sm text-muted-foreground">
                  Start your instructor pathway and help build industry-ready talent
                  through Cisco training delivery.
                </p>
                <div className="mt-auto flex gap-3">
                  <Link to="/training/inquiry?programme=Cisco%20FREE%20Online%20Instructor%20Training">
                    <Button type="button" variant="outline" size="sm">
                      Inquiry
                    </Button>
                  </Link>
                  <a
                    href="/training/inquiry?programme=Cisco%20FREE%20Online%20Instructor%20Training"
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

export default CiscoTrainTheTrainerPage;
