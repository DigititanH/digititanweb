import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import VillageLaunchInviteSection from "@/components/VillageLaunchInviteSection";
import PartnersSection from "@/components/PartnersSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection showCoreValues={false} />
        <VillageLaunchInviteSection ctaHref="https://docs.google.com/forms/d/e/1FAIpQLSf5Eu-tk_m5AmszN5uu2sBJqHB1W8-RNLqyBxkPlgUSFSZV5g/viewform?usp=publish-editor" />
        <VillageLaunchInviteSection showAscInfo useAscImage removeJoinVillage />
        <VillageLaunchInviteSection
          variant="preorder"
          ctaHref="https://forms.office.com/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAO__oJs_XlUMDExMVJKMTZQMjlEOVBOV0tIMjdFRjRZSi4u"
        />
        <ContactSection compactTop compactBottom />
        <PartnersSection compactTop />
      </main>
      <Footer />
    </div>
  );
};

export default Index;