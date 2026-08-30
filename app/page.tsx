import { HeroSection } from "@/components/ui/hero-section-9"
import { ServicesSection } from "@/components/blocks/services-section"
import { PremiumServicesSection } from "@/components/blocks/premium-services-section"
import { DevelopmentProcessSection } from "@/components/blocks/development-process-section"
import { WhyChooseUsSection } from "@/components/blocks/why-choose-us"
import { ContactSection } from "@/components/blocks/contact-section"
import { Footer4Col } from "@/components/ui/footer-column"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-between">
      <HeroSection />
      <ServicesSection />
      <DevelopmentProcessSection />
      <WhyChooseUsSection />
      <ContactSection />
      <Footer4Col />
    </main>
  )
}



