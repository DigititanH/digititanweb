import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const partners = [
  "TechCorp Africa",
  "InnovateSA",
  "Pan-African Bank",
  "GreenEnergy Africa",
  "EduTech Solutions",
  "AfriCloud",
];

const PartnersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="partners" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container-tight">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Trusted Partners
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6">
            Our <span className="text-gradient">Network</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We collaborate with leading organizations across Africa to drive
            meaningful change and sustainable development.
          </p>
        </motion.div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map((partner, index) => (
            <motion.div
              key={partner}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="card-elevated p-6 flex items-center justify-center h-24 hover:border-primary/30 transition-all duration-300 group"
            >
              <span className="font-display font-semibold text-muted-foreground group-hover:text-foreground transition-colors text-center text-sm">
                {partner}
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            Interested in partnering with us?{" "}
            <a
              href="#contact"
              className="text-primary hover:underline font-medium"
            >
              Get in touch
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSection;