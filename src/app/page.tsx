import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { MethodologySection } from "@/components/sections/MethodologySection";
import { StatsSection } from "@/components/sections/StatsSection";
import { PowerBISection } from "@/components/sections/PowerBISection";
import { LiveComments } from "@/components/sections/LiveComments";
import { ContactSection } from "@/components/sections/ContactSection";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import Script from "next/script";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Consultores Manabí",
  url: process.env.AUTH_URL ?? "http://localhost:3000",
  areaServed: "EC",
  description: "Consultoría en inteligencia estratégica, Power BI y sistemas administrativos modernos.",
  serviceType: ["Business intelligence", "Strategic consulting", "Administrative systems"],
};

export default function HomePage() {
  return (
    <>
      <Script id="consultores-jsonld" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(jsonLd)}
      </Script>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <MethodologySection />
      <StatsSection />
      <PowerBISection />
      <LiveComments />
      <ContactSection />
      <WhatsAppFloat />
    </>
  );
}
