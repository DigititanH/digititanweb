import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Cpu,
  GraduationCap,
  Cog,
  Building2,
  Rocket,
  Binary,
} from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "Technology Solutions",
    description:
      "Cutting-edge software development, AI integration, and digital transformation services for African enterprises.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: GraduationCap,
    title: "Robotics Workshops",
    description:
      "Educational programs and hands-on workshops to inspire the next generation of African innovators and engineers.",
    color: "from-amber-400 to-yellow-500",
  },
  {
    icon: Cog,
    title: "Industrial Automation",
    description:
      "Smart manufacturing and process automation solutions to enhance productivity across African industries.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Building2,
    title: "Enterprise Development",
    description:
      "Strategic consulting and support for businesses looking to scale and digitize their operations.",
    color: "from-amber-600 to-amber-800",
  },
  {
    icon: Rocket,
    title: "Innovation Labs",
    description:
      "Research and development hubs fostering breakthrough technologies tailored for African markets.",
    color: "from-yellow-500 to-amber-600",
  },
  {
    icon: Binary,
    title: "Digital Infrastructure",
    description:
      "Building robust digital ecosystems and connectivity solutions for underserved communities.",
    color: "from-orange-400 to-amber-500",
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;