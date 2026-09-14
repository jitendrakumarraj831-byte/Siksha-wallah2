import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { GalleryGrid, type GalleryItem } from '@/components/gallery-grid';
import { JsonLd } from '@/components/json-ld';
import { SITE_NAME, absoluteUrl } from '@/lib/site';

const title = 'Gallery';
const description = `Moments from ${SITE_NAME} counselling sessions, admission camps, workshops and student success stories.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/gallery' },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: absoluteUrl('/gallery'),
    type: 'website',
  },
};

const galleryImages: GalleryItem[] = [
  { id: 1, title: 'Campus Overview', category: 'Campus', image: '📚' },
  { id: 2, title: 'Student Interaction', category: 'Events', image: '👥' },
  { id: 3, title: 'Counselling Session', category: 'Sessions', image: '💼' },
  { id: 4, title: 'Workshop Event', category: 'Events', image: '🎓' },
  { id: 5, title: 'Library Resources', category: 'Facilities', image: '📖' },
  { id: 6, title: 'Student Success', category: 'Success', image: '🏆' },
  { id: 7, title: 'Classroom Sessions', category: 'Campus', image: '🏫' },
  { id: 8, title: 'Networking Events', category: 'Events', image: '🤝' },
  { id: 9, title: 'Student Achievement', category: 'Success', image: '⭐' },
  { id: 10, title: 'Seminar Hall', category: 'Facilities', image: '🎤' },
  { id: 11, title: 'Career Fair', category: 'Events', image: '📋' },
  { id: 12, title: 'Group Photo', category: 'Campus', image: '📷' },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
    { '@type': 'ListItem', position: 2, name: 'Gallery', item: absoluteUrl('/gallery') },
  ],
};

export default function GalleryPage() {
  return (
    <>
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
              <li className="text-foreground font-medium">Gallery</li>
            </ol>
          </nav>

          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Our Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              {description}
            </p>
          </div>

          <GalleryGrid items={galleryImages} />
        </div>
      </main>
      <Footer />
    </>
  );
}
