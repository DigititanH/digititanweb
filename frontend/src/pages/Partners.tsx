import Navbar from "@/components/Navbar";
import PartnersSection from "@/components/PartnersSection";
import Footer from "@/components/Footer";

const PartnersPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <PartnersSection />
      </main>
      <Footer />
    </div>
  );
};

export default PartnersPage;

