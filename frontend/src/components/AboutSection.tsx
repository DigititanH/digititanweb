import { motion, useInView } from "framer-motion";
import { BookOpen, Eye, Globe, HeartHandshake, Lightbulb, ShieldCheck, Users } from "lucide-react";
import { useRef, useState } from "react";

const pillars = [
  {
    icon: BookOpen,
    title: "Digital Skills Development",
    description: "Industry-aligned training that prepares learners for real digital careers.",
  },
  {
    icon: Users,
    title: "Community Upliftment",
    description: "Programmes designed to improve access and inclusion across communities.",
  },
  {
    icon: Globe,
    title: "Innovation Partnerships",
    description: "Collaborative initiatives with public and private sector stakeholders.",
  },
  {
    icon: ShieldCheck,
    title: "Sustainable Impact",
    description: "Long-term interventions that strengthen South Africa's digital economy.",
  },
];

const coreValues = [
  {
    title: "Ubuntu",
    subtitle: "I am because we are",
    description: "",
    icon: HeartHandshake,
  },
  {
    title: "Excellence",
    subtitle: "Quality in every service",
    description: "We commit to high standards, reliable delivery, and measurable outcomes.",
    icon: Lightbulb,
  },
  {
    title: "Empowerment",
    subtitle: "Inclusion for all communities",
    description: "We create equitable digital access and opportunities for youth and communities.",
    icon: Users,
  },
  {
    title: "Integrity",
    subtitle: "Transparency in all engagements",
    description: "We operate with honesty, accountability, and ethical leadership.",
    icon: Eye,
  },
  {
    title: "Innovation",
    subtitle: "Practical impact",
    description: "We transform ideas into scalable solutions that improve lives and livelihoods.",
    icon: Globe,
  },
];

type AboutSectionProps = {
  showCoreValues?: boolean;
};

const AboutSection = ({ showCoreValues = true }: AboutSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedCoreValue, setSelectedCoreValue] = useState(coreValues[0].title);

  return (
    <section id="about" className="section-padding bg-white" ref={ref}>
      <div className="container-tight">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              About Digititan
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-primary md:text-5xl">
              A trusted partner for
              <span className="block text-accent">digital transformation</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              Digititan Holdings is a proudly African technology institution focused on
              digital skills development, innovation enablement, and inclusive socioeconomic growth.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              Our programmes are designed to equip youth, educators, and businesses with
              practical capabilities that support participation in the Fourth Industrial Revolution.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl border border-primary/10 bg-slate-50 p-5 md:p-7"
          >
            <img
              src="/images/cvc.png"
              alt="CVC image"
              className="h-[260px] w-full rounded-xl object-contain bg-white"
            />
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { value: "2017", label: "Founded" },
                { value: "12k+", label: "Learners" },
                { value: "50+", label: "Partners" },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-primary/10 bg-white p-3 text-center">
                  <p className="text-lg font-bold text-primary">{item.value}</p>
                  <p className="text-xs text-slate-600">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 * index }}
              className="rounded-xl border border-primary/10 bg-white p-5"
            >
              <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2.5">
                <pillar.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-primary">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
            </motion.div>
          ))}
        </div>

        {showCoreValues ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-12 rounded-2xl border border-primary/10 bg-slate-50 p-6 md:p-8"
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold text-primary text-center">
              Digititan Core Values
            </h3>
            <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {coreValues.map((value) => (
                <button
                  key={value.title}
                  type="button"
                  onClick={() => setSelectedCoreValue(value.title)}
                  className={[
                    "rounded-lg border bg-white p-4 text-left transition-all duration-300",
                    "hover:border-primary/40 hover:-translate-y-0.5 cursor-pointer",
                    selectedCoreValue === value.title
                      ? "border-primary/50 ring-2 ring-primary/20"
                      : "border-primary/10",
                  ].join(" ")}
                >
                  <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2.5">
                    <value.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-display text-base font-semibold text-primary">{value.title}</h4>
                  <p className="text-sm text-slate-600">{value.subtitle}</p>
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-lg border border-primary/10 bg-white p-4 text-sm text-slate-700">
              {coreValues.find((value) => value.title === selectedCoreValue)?.description}
            </div>
          </motion.div>
        ) : null}

      </div>
    </section>
  );
};

export default AboutSection;