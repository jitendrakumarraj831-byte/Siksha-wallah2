import Link from 'next/link';
import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
  // A 404 must never be indexed, and must never be answered with a 200 page.
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-6xl font-bold text-primary mb-4">404</p>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            This page could not be found
          </h1>
          <p className="text-muted-foreground mb-8">
            The page may have been moved or removed. Try one of the links below, or contact our
            counsellors and we will point you in the right direction.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Go to Home
            </Link>
            <Link
              href="/courses"
              className="px-6 py-3 border border-border font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors"
            >
              Browse Courses
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-border font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
