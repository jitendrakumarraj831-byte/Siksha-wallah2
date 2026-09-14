import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ContactForm } from '@/components/contact-form';
import { JsonLd } from '@/components/json-ld';
import { CONTACT, SITE_NAME, absoluteUrl, formatPhone } from '@/lib/site';

const title = 'Contact Us';
const description = `Contact the ${SITE_NAME} admission desk for free course counselling, college shortlisting and admission guidance. Call, email or send us a message.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/contact' },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: absoluteUrl('/contact'),
    type: 'website',
  },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: `Contact ${SITE_NAME}`,
  description,
  url: absoluteUrl('/contact'),
  mainEntity: {
    '@type': 'EducationalOrganization',
    name: SITE_NAME,
    url: absoluteUrl('/'),
    email: CONTACT.email,
    telephone: CONTACT.phones,
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: absoluteUrl('/contact') },
  ],
};

const whatsappHref = `https://wa.me/${CONTACT.phones[0].replace(/\D/g, '')}`;

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactSchema} />
      <JsonLd data={breadcrumbSchema} />
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground font-medium">Contact</li>
            </ol>
          </nav>

          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Have a question about a course, a college or an admission date? Send us a message and
              a counsellor will get back to you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="p-6 bg-white rounded-xl border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Phone</h2>
              {CONTACT.phones.map((phone) => (
                <p key={phone} className="text-muted-foreground">
                  <a href={`tel:${phone}`} className="hover:text-primary transition-colors">
                    {formatPhone(phone)}
                  </a>
                </p>
              ))}
            </div>

            <div className="p-6 bg-white rounded-xl border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Email</h2>
              <p className="text-muted-foreground">
                <a href={`mailto:${CONTACT.email}`} className="hover:text-primary transition-colors">
                  {CONTACT.email}
                </a>
              </p>
              <p className="text-muted-foreground text-sm mt-2">We respond within 24 hours</p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Hours</h2>
              {CONTACT.hours.map((slot) => (
                <p key={slot.days} className="text-muted-foreground text-sm mb-1">
                  {slot.days}: {slot.time}
                </p>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <ContactForm />

            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
                <h2 className="text-lg font-semibold text-foreground mb-4">Quick Contact</h2>
                <div className="space-y-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <MessageCircle className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">WhatsApp</p>
                      <p className="font-semibold text-foreground">
                        {formatPhone(CONTACT.phones[0])}
                      </p>
                    </div>
                  </a>

                  {CONTACT.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground">Call Us</p>
                        <p className="font-semibold text-foreground">{formatPhone(phone)}</p>
                      </div>
                    </a>
                  ))}

                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Mail className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="font-semibold text-foreground">{CONTACT.email}</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="p-6 bg-white rounded-xl border border-border/50">
                <h2 className="text-lg font-semibold text-foreground mb-2">Ready to apply?</h2>
                <p className="text-muted-foreground text-sm mb-4">
                  If you already know the course you want, start your application and we will call
                  you with a shortlist of recognised colleges.
                </p>
                <Link
                  href="/apply"
                  className="inline-block px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Apply for Admission
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
