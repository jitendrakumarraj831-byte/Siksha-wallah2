import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/sections/hero';
import { WhyChooseUsSection } from '@/components/sections/why-choose-us';
import { PopularCoursesSection } from '@/components/sections/popular-courses';
import { AdmissionProcessSection } from '@/components/sections/admission-process';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { PartnerCollegesSection } from '@/components/sections/partner-colleges';
import { BlogSection } from '@/components/sections/blog-section';
import { FAQSection } from '@/components/sections/faq';
import { CTASection } from '@/components/sections/cta';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-16 md:pt-20">
        <HeroSection />
        <WhyChooseUsSection />
        <PopularCoursesSection />
        <AdmissionProcessSection />
        <TestimonialsSection />
        <PartnerCollegesSection />
        <BlogSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
