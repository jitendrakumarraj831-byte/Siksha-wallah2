import type { Metadata } from 'next';
import Link from 'next/link';
import { ClipboardList, FileCheck2, PhoneCall, School } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AdmissionForm } from '@/components/admission-form';
import { JsonLd } from '@/components/json-ld';
import { CONTACT, SITE_NAME, absoluteUrl, formatPhone } from '@/lib/site';

const title = 'Apply for Admission';
const description =
  'Apply for admission through Siksha Wallah. Share your course preference and qualification, and our counsellors will shortlist recognised colleges and guide you through the admission process free of cost.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/apply' },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: absoluteUrl('/apply'),
    type: 'website',
  },
};

const steps = [
  {
    icon: ClipboardList,
    title: 'Submit your details',
    text: 'Fill in the form with your course preference, qualification and city so we know where to start.',
  },
  {
    icon: PhoneCall,
    title: 'Counselling call',
    text: 'A counsellor calls you to understand your marks, budget and location preference.',
  },
  {
    icon: School,
    title: 'College shortlist',
    text: 'We share recognised colleges that match your profile, along with fees and the admission schedule.',
  },
  {
    icon: FileCheck2,
    title: 'Application and documents',
    text: 'We help you complete the application, arrange documents and track it through to confirmation.',
  },
];

const documents = [
  'Class 10 marksheet and certificate',
  'Class 12 marksheet and certificate, where applicable',
  'Graduation marksheets for postgraduate and B.Ed courses',
  'Transfer certificate and migration certificate',
  'Caste, income or domicile certificate, where applicable',
  'Aadhaar card and recent passport size photographs',
];

const faqs = [
  {
    question: 'Is there any charge for applying through Siksha Wallah?',
    answer:
      'No. Counselling, college shortlisting and application support are free for students. You pay fees only to the college you finally join.',
  },
  {
    question: 'When should I apply?',
    answer:
      'Apply as early as you can in the admission season. Seats in recognised colleges fill quickly, and early applicants get more choice of college and course.',
  },
  {
    question: 'Can you help if I have not decided on a course yet?',
    answer:
      'Yes. Select "Other / Not decided yet" in the form. Our counsellors will discuss your marks, interests and career plans before suggesting options.',
  },
  {
    question: 'Do you only work with recognised colleges?',
    answer:
      'Yes. We check statutory approval, such as NCTE for teaching courses, INC for nursing and PCI for pharmacy, before recommending any institution.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
    { '@type': 'ListItem', position: 2, name: 'Apply for Admission', item: absoluteUrl('/apply') },
  ],
};

export default function ApplyPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32 bg-secondary/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground font-medium">Apply for Admission</li>
            </ol>
          </nav>

          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Apply for Admission
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              {description}
            </p>
          </div>

          {/* How it works */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
              How the admission process works
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div key={step.title} className="p-6 bg-white rounded-xl border border-border">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-xs font-semibold text-primary mb-1">Step {index + 1}</p>
                  <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Form + documents */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <section className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-foreground mb-6">Admission enquiry form</h2>
              <AdmissionForm />
            </section>

            <aside className="space-y-6">
              <div className="p-6 bg-white rounded-xl border border-border">
                <h2 className="text-lg font-bold text-foreground mb-4">Documents to keep ready</h2>
                <ul className="space-y-2 text-sm text-muted-foreground list-disc list-outside pl-5">
                  {documents.map((document) => (
                    <li key={document}>{document}</li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
                <h2 className="text-lg font-bold text-foreground mb-2">Prefer to talk first?</h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Call our admission desk during working hours and speak to a counsellor directly.
                </p>
                <ul className="space-y-2">
                  {CONTACT.phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={`tel:${phone}`}
                        className="font-semibold text-primary hover:underline"
                      >
                        {formatPhone(phone)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* FAQs */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">Admission FAQs</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="p-6 bg-white rounded-xl border border-border">
                  <h3 className="font-bold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
