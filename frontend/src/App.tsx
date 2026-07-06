import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import AboutPage from "./pages/About";
import ServicesPage from "./pages/Services";
import PartnersPage from "./pages/Partners";
import ContactPage from "./pages/Contact";
import DigititanTechnologiesPage from "./pages/DigititanTechnologies";
import DigititanEduTechPage from "./pages/DigititanEduTech";
import DigititanPropertiesPage from "./pages/DigititanProperties";
import VillageNetAcadPage from "./pages/VillageNetAcad";
import CiscoProgrammePage from "./pages/CiscoProgramme";
import CiscoItEssentialPage from "./pages/CiscoItEssential";
import CiscoCcstPage from "./pages/CiscoCcst";
import CiscoCcnaPage from "./pages/CiscoCcna";
import CiscoTrainTheTrainerPage from "./pages/CiscoTrainTheTrainer";
import InquiryPage from "./pages/Inquiry";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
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
            path="/training/village-netacad"
            element={<VillageNetAcadPage />}
          />
          <Route
            path="/training/cisco"
            element={<CiscoProgrammePage />}
          />
          <Route
            path="/training/cisco/it-essential"
            element={<CiscoItEssentialPage />}
          />
          <Route
            path="/training/cisco/ccst"
            element={<CiscoCcstPage />}
          />
          <Route
            path="/training/cisco/ccna"
            element={<CiscoCcnaPage />}
          />
          <Route
            path="/training/cisco/train-the-trainer"
            element={<CiscoTrainTheTrainerPage />}
          />
          <Route path="/training/inquiry" element={<InquiryPage />} />
          <Route
            path="/services/digititan-properties"
            element={<DigititanPropertiesPage />}
          />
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
