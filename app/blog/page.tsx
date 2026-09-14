import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BlogList } from '@/components/blog-list';
import { JsonLd } from '@/components/json-ld';
import { blogPosts } from '@/lib/blog';
import { SITE_NAME, absoluteUrl } from '@/lib/site';

const title = 'Blog';
const description =
  'Admission guides, entrance exam preparation tips, scholarship information and career advice from the Siksha Wallah counselling team.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: absoluteUrl('/blog'),
    type: 'website',
  },
};

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: `${SITE_NAME} Blog`,
  description,
  url: absoluteUrl('/blog'),
  blogPost: blogPosts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    url: absoluteUrl(`/blog/${post.slug}`),
  })),
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogSchema} />
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32 bg-secondary/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Education Blog
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              {description}
            </p>
          </div>

          <BlogList posts={blogPosts} />
        </div>
      </main>
      <Footer />
    </>
  );
}
