import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Rocket, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const highlights = [
  {
    title: "Digital Skills Training",
    text: "Practical learning programmes for youth, educators, and communities.",
    icon: GraduationCap,
  },
  {
    title: "Innovation & Enterprise",
    text: "Support for startups and digital transformation initiatives.",
    icon: Rocket,
  },
  {
    title: "Inclusive Impact",
    text: "Bridging the digital divide through nationwide partnerships.",
    icon: Users,
  },
];

const HeroSection = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-hero pt-36 md:pt-44 pb-20 md:pb-24">
      <div className="absolute inset-0 opacity-25">
        <div className="absolute -top-16 -left-20 h-72 w-72 rounded-full bg-white/25 blur-3xl" />
        <div className="absolute top-1/3 -right-20 h-72 w-72 rounded-full bg-emerald-300/25 blur-3xl" />
      </div>

      <div className="container-tight px-6 md:px-10 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="inline-flex items-center rounded-full bg-white/15 px-4 py-1 text-sm font-medium text-white/95 border border-white/25">
              Digititan Holdings
            </p>
            <h1 className="mt-6 font-display text-4xl md:text-5xl lg:text-6xl leading-tight font-bold text-white">
              Empowering South Africa with
              <span className="block text-emerald-200">Future-Ready Digital Skills</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-slate-100/95">
              Digititan delivers high-impact digital training, innovation programmes, and
              technology partnerships to build a stronger, more inclusive digital economy.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild variant="gold" size="lg">
                <Link to="/training/cisco">
                  Apply Programme
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl border border-white/20 bg-white/10 p-4 md:p-6 backdrop-blur-sm"
          >
            <img
              src="/images/cover2.jpeg"
              alt="Digititan digital skills initiatives"
              className="h-[320px] w-full rounded-xl object-cover"
            />
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[
                { value: "12k+", label: "Learners reached" },
                { value: "50+", label: "Partner organisations" },
                { value: "9", label: "Provinces covered" },
              ].map((item) => (
                <div key={item.label} className="rounded-lg bg-white/15 px-2 py-3">
                  <p className="text-xl font-bold text-white">{item.value}</p>
                  <p className="text-xs text-white/85">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 * index }}
              className="rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm"
            >
              <item.icon className="h-7 w-7 text-emerald-200" />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-100/90">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
