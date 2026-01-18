import HeroSection from '@/components/hero/HeroSection';
import TestimonialCarousel from '@/components/testimonials/TestimonialCarousel';
import SolarCalculator from '@/components/calculator/SolarCalculator';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <TestimonialCarousel />
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SolarCalculator />
        </div>
      </section>
    </>
  );
}