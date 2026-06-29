import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#0066FF',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://sikshawalah.com'),
  title: {
    default: 'Siksha Wallah - Premium Education Consultancy',
    template: '%s | Siksha Wallah',
  },
  description: 'Expert education consultancy providing guidance for B.Ed, D.El.Ed, Nursing, Pharmacy, Engineering, and professional courses.',
  keywords: [
    'education consultancy',
    'course guidance',
    'admission help',
    'B.Ed',
    'D.El.Ed',
    'Nursing',
    'Pharmacy',
    'Engineering',
    'Professional courses',
  ],
  authors: [{ name: 'Siksha Wallah' }],
  creator: 'Siksha Wallah',
  publisher: 'Siksha Wallah',
  formatDetection: {
    email: true,
    telephone: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://sikshawalah.com',
    siteName: 'Siksha Wallah',
    title: 'Siksha Wallah - Premium Education Consultancy',
    description: 'Expert education consultancy providing guidance for various professional and academic courses.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Siksha Wallah',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Siksha Wallah - Premium Education Consultancy',
    description: 'Expert education consultancy providing guidance for various professional and academic courses.',
    creator: '@sikshawalah',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://sikshawalah.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0066FF" />
      </head>
      <body className="bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
