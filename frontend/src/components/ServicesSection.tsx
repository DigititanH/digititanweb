import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Cpu,
  GraduationCap,
  Building2,
} from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "Digititan Technologies",
    description:
      "Cutting-edge software development, AI integration, and digital transformation services for African enterprises.",
    color: "from-amber-500 to-orange-600",
    readMoreTo: "/services/digititan-technologies",
  },
  {
    icon: GraduationCap,
    title: "Digititan EduTech",
    description:
      "The Village NetAcad Programme by Digititan Holdings is a bold national digital skills movement designed to bring world-class networking and cybersecurity training directly into local communities.",
    color: "from-amber-400 to-yellow-500",
    readMoreTo: "/services/digititan-edutech",
  },
  {
    icon: Building2,
    title: "Digititan Properties",
    description:
      "Property development and real estate services focused on sustainable growth and long-term value.",
    color: "from-amber-600 to-amber-800",
    readMoreTo: "/services/digititan-properties",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding" ref={ref}>
      <div className="container-tight">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            What We Do
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive technology solutions designed to accelerate Africa's
            digital transformation and economic growth.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
              className="group relative card-elevated p-8 hover:border-primary/30 transition-all duration-500 overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                {service.readMoreTo ? (
                  <Link to={service.readMoreTo}>
                    <Button type="button" variant="gold" size="sm" className="mt-6">
                      Read more
                    </Button>
                  </Link>
                ) : (
                  <Button type="button" variant="gold" size="sm" className="mt-6">
                    Read more
                  </Button>
                )}

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;