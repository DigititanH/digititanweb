import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import RotatingEarth from "@/components/RotatingEarth";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const slides = [
  {
    title: "Building the Digital Generation",
    description:
      "Digititan Holdings is a proudly African company transforming communities through practical innovation and technology.",
  },
  {
    title: "Skills For Real Opportunities",
    description:
      "From Village NetAcad to CISCO pathways, we equip learners with career-ready digital and networking capabilities.",
  },
  {
    title: "Innovation That Scales",
    description:
      "We partner with organisations to launch resilient solutions that strengthen Africa's digital economy.",
  },
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-[120vh] flex items-center justify-center overflow-hidden bg-black"
    >
      <div className="absolute inset-0 z-0 top-32">
        <RotatingEarth className="w-full h-full" />
      </div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/50 via-transparent to-black/60" />

      <div className="relative z-10 container-tight section-padding pt-32 flex flex-col items-center">
        <Carousel opts={{ loop: true }} className="w-full max-w-4xl">
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem key={slide.title}>
                <div className="text-center px-4">
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white drop-shadow-lg"
                  >
                    {slide.title}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 text-center drop-shadow-md"
                  >
                    {slide.description}
                  </motion.p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 md:-left-6" />
          <CarouselNext className="right-0 md:-right-6" />
        </Carousel>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col gap-4 items-center mt-8"
        >
          <Link to="/about">
            <Button variant="gold" size="lg" className="group">
              Explore About Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
