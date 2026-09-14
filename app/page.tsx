import type { Metadata } from 'next';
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
import { JsonLd } from '@/components/json-ld';
import { SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from '@/lib/site';
import { courses } from '@/lib/courses';

export const metadata: Metadata = {
  title: `${SITE_NAME} - Education Consultancy & Admission Guidance`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE_NAME} - Education Consultancy & Admission Guidance`,
    description: SITE_DESCRIPTION,
    url: absoluteUrl('/'),
    type: 'website',
  },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Education consultancy and admission guidance',
  provider: { '@id': absoluteUrl('/#organization') },
  areaServed: 'IN',
  description: SITE_DESCRIPTION,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Courses we counsel for',
    itemListElement: courses.map((course) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Course',
        name: course.name,
        url: absoluteUrl(`/courses/${course.slug}`),
        description: course.description,
        provider: { '@id': absoluteUrl('/#organization') },
      },
    })),
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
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
