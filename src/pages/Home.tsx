import HeroSection        from '../sections/HeroSection';
import MarqueeSection     from '../sections/MarqueeSection';
import ProductsSection    from '../sections/ProductsSection';
import AboutSection       from '../sections/AboutSection';
import StatsSection       from '../sections/StatsSection';
import ExpertiseSection   from '../sections/ExpertiseSection';
import CommitmentsSection from '../sections/CommitmentsSection';
import IndustriesSection  from '../sections/IndustriesSection';
import ServicesSection    from '../sections/ServicesSection';
import WhyChooseSection   from '../sections/WhyChooseSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import FaqSection         from '../sections/FaqSection';
import CtaSection         from '../sections/CtaSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <MarqueeSection />
      <ProductsSection />
      <AboutSection />
      <StatsSection />
      <ExpertiseSection />
      <CommitmentsSection />
      <IndustriesSection />
      <ServicesSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
