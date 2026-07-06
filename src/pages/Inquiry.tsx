import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useSearchParams } from "react-router-dom";
import { submitInquiry } from "@/lib/inquiryApi";

const InquiryPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const initialProgramme =
    searchParams.get("programme") || "Cisco Certified Support Technician (CCST) Training";
  const [programme, setProgramme] = useState(initialProgramme);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      fullName: (formData.get("name") as string).trim(),
      email: (formData.get("email") as string).trim(),
      phone: formData.get("phone") as string,
      programme: (formData.get("programme") as string).trim(),
      message: (formData.get("message") as string).trim(),
    };
    const nextErrors: Record<string, string> = {};

    if (!payload.fullName) nextErrors.name = "Full name is required.";
    else if (payload.fullName.length < 2) nextErrors.name = "Full name must be at least 2 characters.";
    if (!payload.email) nextErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email))
      nextErrors.email = "Please enter a valid email address.";
    if (!payload.programme) nextErrors.programme = "Programme is required.";
    else if (payload.programme.length < 2)
      nextErrors.programme = "Programme must be at least 2 characters.";
    if (!payload.message) nextErrors.message = "Message is required.";
    else if (payload.message.length < 5) nextErrors.message = "Message must be at least 5 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      await submitInquiry(payload);

      toast({
        title: "Inquiry sent",
        description: "Your inquiry has been sent to info@digititan.co.za.",
      });
      (e.target as HTMLFormElement).reset();
      setProgramme(initialProgramme);
    } catch (error) {
      const description =
        error instanceof Error ? error.message : "Please try again in a moment.";
      toast({
        title: "Submission failed",
        description,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-20 section-padding">
        <div className="container-tight">
          <div className="card-elevated p-8 md:p-12">
            <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Programme <span className="text-gradient">Inquiry</span>
            </h1>
            <p className="text-muted-foreground mb-8 max-w-2xl">
              Complete the form below and we will send your inquiry to
              info@digititan.co.za.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Input
                    name="name"
                    placeholder="Full Name"
                    required
                    aria-invalid={Boolean(errors.name)}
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
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    required
                    aria-invalid={Boolean(errors.email)}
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
              <div className="grid md:grid-cols-2 gap-4">
                <Input name="phone" placeholder="Phone Number" />
                <div>
                  <Input
                    name="programme"
                    placeholder="Programme"
                    value={programme}
                    onChange={(e) => {
                      setProgramme(e.target.value);
                      setErrors((prev) => {
                        const { programme, ...rest } = prev;
                        return rest;
                      });
                    }}
                    required
                    aria-invalid={Boolean(errors.programme)}
                  />
                  {errors.programme ? (
                    <p className="text-sm text-destructive mt-1">{errors.programme}</p>
                  ) : null}
                </div>
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder="Tell us what you want to inquire about..."
                  rows={6}
                  required
                  aria-invalid={Boolean(errors.message)}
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
              <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Inquiry"}
              </Button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default InquiryPage;
