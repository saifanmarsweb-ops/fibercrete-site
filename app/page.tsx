import AboutSection from '@/components/sections/AboutSection';
import AppScrollSection from '@/components/sections/AppScrollSection';
import ApplicationsSection from '@/components/sections/ApplicationsSection';
import CertificationsSection from '@/components/sections/CertificationsSection';
import ClientsSection from '@/components/sections/ClientsSection';
import CompanyStatsSection from '@/components/sections/CompanyStatsSection';
import ExpertiseSection from '@/components/sections/ExpertiseSection';
import FaqSection from '@/components/sections/FaqSection';
import HeroSection from '@/components/sections/HeroSection';
import MediaSection from '@/components/sections/MediaSection';
import OfferingsSection from '@/components/sections/OfferingsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import WhySection from '@/components/sections/WhySection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <OfferingsSection />
      <CertificationsSection />
      <ExpertiseSection />
      <AppScrollSection />
      <ClientsSection />
      <CompanyStatsSection />
      <MediaSection />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
}
