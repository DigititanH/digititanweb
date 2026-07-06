import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Send, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const partnerLogos = [
  "/images/logo2.jpeg",
  "/images/logo3.jpeg",
  "/images/logo4.jpeg",
  "/images/logo5.jpeg",
  "/images/logo6.jpeg",
  "/images/logo7.jpeg",
  "/images/logo8.jpeg",
  "/images/logo9.jpeg",
  "/images/log010.jpeg",
];

const PartnersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const { toast } = useToast();

  useEffect(() => {
    if (!carouselApi) {
      return;
    }

    const autoplay = window.setInterval(() => {
      if (carouselApi.canScrollNext()) {
        carouselApi.scrollNext();
      } else {
        carouselApi.scrollTo(0);
      }
    }, 3000);

    return () => {
      window.clearInterval(autoplay);
    };
  }, [carouselApi]);

  const handlePartnerSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: `Partnership Inquiry from ${formData.get("company") as string}`,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch("http://localhost:3001/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to submit");

      toast({
        title: "Partnership inquiry sent!",
        description: "We'll review your inquiry and get back to you soon.",
      });
      (e.target as HTMLFormElement).reset();
      setShowForm(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send inquiry. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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

        {/* Partners Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="px-12 md:px-14"
        >
          <Carousel
            setApi={setCarouselApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {partnerLogos.map((logoPath, index) => (
                <CarouselItem key={`${logoPath}-${index}`} className="basis-1/2 md:basis-1/3 lg:basis-1/4">
                  <div className="card-elevated p-3 flex items-center justify-center h-36 hover:border-primary/30 transition-all duration-300">
                    <img
                      src={logoPath}
                      alt=""
                      className="w-full h-full object-contain"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 md:left-3" />
            <CarouselNext className="right-2 md:right-3" />
          </Carousel>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Interested in partnering with us?
          </p>
          <Button
            variant="gold"
            size="lg"
            onClick={() => setShowForm(!showForm)}
            className="group"
          >
            {showForm ? "Close" : "Get in touch"}
          </Button>
        </motion.div>

        {/* Partnership Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: 20, height: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-10 max-w-2xl mx-auto overflow-hidden"
            >
              <div className="card-elevated p-8 relative">
                <button
                  onClick={() => setShowForm(false)}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <h3 className="font-display text-xl font-semibold mb-2">
                  Partnership Inquiry
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Fill in the form below and we'll get back to you about partnership opportunities.
                </p>

                <form onSubmit={handlePartnerSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="partner-name" className="block text-sm font-medium mb-2">
                        Full Name
                      </label>
                      <Input
                        id="partner-name"
                        name="name"
                        placeholder="Your full name"
                        required
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div>
                      <label htmlFor="partner-email" className="block text-sm font-medium mb-2">
                        Email
                      </label>
                      <Input
                        id="partner-email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        required
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="partner-company" className="block text-sm font-medium mb-2">
                      Company / Organisation
                    </label>
                    <Input
                      id="partner-company"
                      name="company"
                      placeholder="Your company or organisation name"
                      required
                      className="bg-secondary border-border"
                    />
                  </div>

                  <div>
                    <label htmlFor="partner-message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea
                      id="partner-message"
                      name="message"
                      placeholder="Tell us about the partnership opportunity..."
                      rows={4}
                      required
                      className="bg-secondary border-border resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Submit Inquiry
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default PartnersSection;