import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Send, Facebook, Linkedin, Instagram } from "lucide-react";
import { submitInquiry } from "@/lib/inquiryApi";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.61a8.21 8.21 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.04z" />
  </svg>
);
import { useToast } from "@/hooks/use-toast";

type ContactSectionProps = {
  compactTop?: boolean;
  compactBottom?: boolean;
};

const ContactSection = ({ compactTop = false, compactBottom = false }: ContactSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const fullName = (formData.get("name") as string).trim();
    const email = (formData.get("email") as string).trim();
    const subject = (formData.get("subject") as string).trim();
    const message = (formData.get("message") as string).trim();
    const nextErrors: Record<string, string> = {};

    if (!fullName) nextErrors.name = "Name is required.";
    else if (fullName.length < 2) nextErrors.name = "Name must be at least 2 characters.";
    if (!email) nextErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "Please enter a valid email address.";
    if (!subject) nextErrors.subject = "Subject is required.";
    else if (subject.length < 2) nextErrors.subject = "Subject must be at least 2 characters.";
    if (!message) nextErrors.message = "Message is required.";
    else if (message.length < 5) nextErrors.message = "Message must be at least 5 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    const payload = {
      fullName,
      email,
      phone: "",
      programme: subject || "General Contact",
      message,
    };

    try {
      await submitInquiry(payload);

      toast({
        title: "Message sent!",
        description: "We'll get back to you as soon as possible.",
      });
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      const description =
        error instanceof Error ? error.message : "Failed to send message. Please try again.";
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
      id="contact"
      className={`section-padding bg-slate-50 ${compactTop ? "!pt-0" : ""} ${compactBottom ? "!pb-0" : ""}`}
      ref={ref}
    >
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-primary font-semibold text-sm uppercase tracking-wider">
            Contact Us
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6 text-primary">
            Engage with our
            <span className="block text-accent">Digital Skills Team</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Reach out for enrolment support, programme partnerships, and collaborative
            digital development opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display text-2xl font-semibold mb-8 text-primary">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium mb-1">Email</p>
                  <a
                    href="mailto:info@digititan.co.za"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    info@digititan.co.za
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium mb-1">Phone</p>
                  <a
                    href="tel:0128440176"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    012 844 0176/0184
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium mb-1">Location</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=1+Mark+Shuttleworth+Street,+The+Innovation+Hub,+Lynwood,+Pretoria+0087"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors underline"
                  >
                    1 Mark Shuttleworth, The Innovation Hub, Lynwood, Pretoria 0087
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <p className="font-medium mb-4">Follow Us</p>
              <div className="flex gap-4">
                {[
                  { name: "Facebook", url: "https://www.facebook.com/DigititanAfrica/", icon: Facebook, color: "bg-blue-600 hover:bg-blue-700 text-white" },
                  { name: "LinkedIn", url: "https://www.linkedin.com/company/digititanholdings/", icon: Linkedin, color: "bg-sky-600 hover:bg-sky-700 text-white" },
                  { name: "Instagram", url: "https://www.instagram.com/digititanafrica/", icon: Instagram, color: "bg-pink-500 hover:bg-pink-600 text-white" },
                  { name: "TikTok", url: "https://www.tiktok.com/@digititan6?_r=1&_t=ZS-93yBc5jkJvd", icon: TikTokIcon, color: "bg-white hover:bg-gray-100 text-black border border-gray-200" },
                ].map(
                  (social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${social.color}`}
                    >
                      <span className="sr-only">{social.name}</span>
                      <social.icon className="w-5 h-5" />
                    </a>
                  )
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="card-elevated p-8 border border-primary/15">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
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
                  {errors.name ? <p className="text-sm text-destructive mt-1">{errors.name}</p> : null}
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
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

              <div className="mb-6">
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium mb-2"
                >
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="How can we help?"
                  required
                  aria-invalid={Boolean(errors.subject)}
                  className="bg-secondary border-border"
                  onChange={() =>
                    setErrors((prev) => {
                      const { subject, ...rest } = prev;
                      return rest;
                    })
                  }
                />
                {errors.subject ? (
                  <p className="text-sm text-destructive mt-1">{errors.subject}</p>
                ) : null}
              </div>

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your project..."
                  rows={5}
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
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;