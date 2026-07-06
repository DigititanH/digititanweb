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
import { submitInquiry } from "@/lib/inquiryApi";

const partners = [
  {
    name: "Cisco",
    color: "from-amber-400 to-yellow-500",
    logo: "/images/logo3.jpeg",
    showName: false,
  },
  { name: "CompTIA", color: "from-orange-500 to-red-500", logo: "/images/logo4.jpg" },
  {
    name: "Department of Women, Youth and Persons with Disability",
    color: "from-amber-600 to-amber-800",
    logo: "/images/logo8.jpeg",
  },
  {
    name: "Department of Social Development",
    color: "from-yellow-500 to-amber-600",
    logo: "/images/logo9.jpeg",
  },
  {
    name: "COGTA",
    color: "from-amber-500 to-orange-600",
    logo: "/images/cogta.jfif",
  },
  {
    name: "Enterprise Ilembe",
    color: "from-orange-400 to-amber-500",
    logo: "/images/log010.jpeg",
  },
  {
    name: "Partner 7",
    color: "from-amber-500 to-yellow-500",
    logo: "/images/logo5.jpeg",
  },
  {
    name: "Partner 8",
    color: "from-orange-500 to-amber-600",
    logo: "/images/logo6.jpeg",
  },
  {
    name: "Partner 9",
    color: "from-yellow-400 to-orange-500",
    logo: "/images/logo7.jpeg",
  },
];

type PartnersSectionProps = {
  compactTop?: boolean;
};

const PartnersSection = ({ compactTop = false }: PartnersSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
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

    const formData = new FormData(e.currentTarget);
    const fullName = (formData.get("name") as string).trim();
    const email = (formData.get("email") as string).trim();
    const company = (formData.get("company") as string).trim();
    const message = (formData.get("message") as string).trim();
    const nextErrors: Record<string, string> = {};

    if (!fullName) nextErrors.name = "Full name is required.";
    else if (fullName.length < 2) nextErrors.name = "Full name must be at least 2 characters.";
    if (!email) nextErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "Please enter a valid email address.";
    if (!company) nextErrors.company = "Company / organisation is required.";
    if (!message) nextErrors.message = "Message is required.";
    else if (message.length < 5) nextErrors.message = "Message must be at least 5 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    const payload = {
      fullName,
      email,
      phone: "",
      programme: "Partnership Inquiry",
      message: `Company / Organisation: ${company}\n\n${message}`,
    };

    try {
      await submitInquiry(payload);

      toast({
        title: "Partnership inquiry sent!",
        description: "We'll review your inquiry and get back to you soon.",
      });
      (e.target as HTMLFormElement).reset();
      setShowForm(false);
    } catch (error) {
      const description =
        error instanceof Error ? error.message : "Failed to send inquiry. Please try again.";
      toast({
        title: "Error",
        description,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="partners"
      className={`section-padding bg-white ${compactTop ? "!pt-0" : ""}`}
      ref={ref}
    >
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6 text-primary">
            Building capacity through
            <span className="block text-accent">strategic partnerships</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We collaborate with public and private sector partners to deliver digital
            literacy, ICT certification, and innovation programmes at scale.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="px-3 sm:px-8 md:px-14 py-6 md:py-8 rounded-2xl border border-primary/10 bg-slate-50"
        >
          <Carousel
            setApi={setCarouselApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 sm:-ml-4">
              {partners.map((partner) => (
                <CarouselItem
                  key={partner.name}
                  className="basis-[88%] sm:basis-1/2 md:basis-1/3 pl-2 sm:pl-4"
                >
                  <div className="w-full max-w-[220px] h-[130px] sm:h-[140px] mx-auto flex items-center justify-center bg-white rounded-xl border border-primary/10 px-4">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        className="h-20 w-full object-contain"
                      />
                    ) : null}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:inline-flex left-0 md:left-2" />
            <CarouselNext className="hidden sm:inline-flex right-0 md:right-2" />
          </Carousel>
          <p className="mt-3 text-center text-xs text-muted-foreground sm:hidden">
            Swipe to view more partners
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4 text-lg">
            Interested in partnering on digital skills delivery?
          </p>
          <Button
            variant="gold"
            size="lg"
            onClick={() => setShowForm(!showForm)}
            className="group"
          >
            {showForm ? "Close Form" : "Partner With Digititan"}
          </Button>
        </motion.div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: 20, height: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-10 max-w-2xl mx-auto overflow-hidden"
            >
              <div className="card-elevated p-8 relative border-primary/15">
                <button
                  onClick={() => setShowForm(false)}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <h3 className="font-display text-xl font-semibold mb-2 text-primary">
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
                        aria-invalid={Boolean(errors.name)}
                        className="bg-secondary border-border"
                        onChange={() =>
                          setErrors((prev) => {
                            const { name, ...rest } = prev;
                            return rest;
                          })
                        }
                      />
                      {errors.name ? (
                        <p className="text-sm text-destructive mt-1">{errors.name}</p>
                      ) : null}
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
                        aria-invalid={Boolean(errors.email)}
                        className="bg-secondary border-border"
                        onChange={() =>
                          setErrors((prev) => {
                            const { email, ...rest } = prev;
                            return rest;
                          })
                        }
                      />
                      {errors.email ? (
                        <p className="text-sm text-destructive mt-1">{errors.email}</p>
                      ) : null}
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
                      aria-invalid={Boolean(errors.company)}
                      className="bg-secondary border-border"
                      onChange={() =>
                        setErrors((prev) => {
                          const { company, ...rest } = prev;
                          return rest;
                        })
                      }
                    />
                    {errors.company ? (
                      <p className="text-sm text-destructive mt-1">{errors.company}</p>
                    ) : null}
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
                      aria-invalid={Boolean(errors.message)}
                      className="bg-secondary border-border resize-none"
                      onChange={() =>
                        setErrors((prev) => {
                          const { message, ...rest } = prev;
                          return rest;
                        })
                      }
                    />
                    {errors.message ? (
                      <p className="text-sm text-destructive mt-1">{errors.message}</p>
                    ) : null}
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