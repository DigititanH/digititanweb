import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Lightbulb, Users, Globe } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To work tirelessly towards making Africa a First-World continent grounded on harnessing technology and innovation.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We leverage cutting-edge technologies to create solutions that address Africa's unique challenges and opportunities.",
  },
  {
    icon: Users,
    title: "Economic Independence",
    description:
      "Building sustainable enterprises that empower African communities and foster economic self-reliance.",
  },
  {
    icon: Globe,
    title: "Pan-African Vision",
    description:
      "A unified approach to development that benefits all people across the African continent.",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-gradient-hero" ref={ref}>
      <div className="container-tight">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            About Us
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6">
            Our <span className="text-gradient">Story</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Digititan (PTY) LTD is a proudly African company founded on a
            mission of working tirelessly towards making Africa a First-World
            continent. We harness technology and innovation to attain economic
            independence that serves all its people.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
              className="card-elevated p-8 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <value.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="card-elevated p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-radial opacity-50" />
            <div className="relative z-10">
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Our Vision
              </h3>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                "We aim to build one of the{" "}
                <span className="text-gradient font-semibold">
                  strongest companies in the world
                </span>{" "}
                that will utilise all its resources for the benefit of the
                people of Africa."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;