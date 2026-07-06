import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AboutPage from "./pages/About";
import ServicesPage from "./pages/Services";
import PartnersPage from "./pages/Partners";
import ContactPage from "./pages/Contact";
import DigititanTechnologiesPage from "./pages/DigititanTechnologies";
import DigititanEduTechPage from "./pages/DigititanEduTech";
import DigititanPropertiesPage from "./pages/DigititanProperties";
import CiscoProgrammePage from "./pages/CiscoProgramme";
import InquiryPage from "./pages/Inquiry";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route
            path="/services/digititan-technologies"
            element={<DigititanTechnologiesPage />}
          />
          <Route
            path="/services/digititan-edutech"
            element={<DigititanEduTechPage />}
          />
          <Route
            path="/services/digititan-properties"
            element={<DigititanPropertiesPage />}
          />
          <Route
            path="/training/village-netacad"
            element={<DigititanEduTechPage />}
          />
          <Route
            path="/training/cisco"
            element={<CiscoProgrammePage />}
          />
          <Route path="/training/inquiry" element={<InquiryPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
