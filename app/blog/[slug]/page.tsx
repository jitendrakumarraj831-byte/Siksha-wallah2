import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { JsonLd } from '@/components/json-ld';
import { blogPosts, getBlogPost } from '@/lib/blog';
import { SITE_NAME, absoluteUrl } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-renders every article so crawlers get static HTML on the first request. */
export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return { title: 'Article Not Found', robots: { index: false, follow: true } };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} | ${SITE_NAME}`,
      description: post.excerpt,
      url: absoluteUrl(`/blog/${post.slug}`),
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/** Renders the stored markdown-lite content, grouping consecutive list items. */
function ArticleBody({ content }: { content: string }) {
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={key} className="list-disc list-outside pl-6 space-y-2 text-muted-foreground mb-4">
        {listItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  content.split('\n').forEach((line, index) => {
    const trimmed = line.trim();

    if (trimmed.startsWith('- ')) {
      listItems.push(trimmed.slice(2));
      return;
    }

    flushList(`list-${index}`);

    if (trimmed === '') return;

    if (trimmed.startsWith('## ')) {
      blocks.push(
        <h2 key={index} className="text-2xl font-bold text-foreground mt-8 mb-4">
          {trimmed.slice(3)}
        </h2>
      );
      return;
    }

    blocks.push(
      <p key={index} className="text-muted-foreground leading-relaxed mb-4">
        {trimmed}
      </p>
    );
  });

  flushList('list-end');

  return <>{blocks}</>;
}

export default async function BlogDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  // A real 404 rather than a 200 "not found" page, so unknown slugs are never
  // indexed as soft 404s.
  if (!post) {
    notFound();
  }

  const postUrl = absoluteUrl(`/blog/${post.slug}`);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    articleSection: post.category,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'en-IN',
    author: { '@type': 'Person', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: absoluteUrl('/'),
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
    url: postUrl,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteUrl('/blog') },
      { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
    ],
  };

  const relatedPosts = post.relatedPosts
    .map((relatedSlug) => getBlogPost(relatedSlug))
    .filter((related): related is NonNullable<typeof related> => Boolean(related));

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32 bg-white">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
            </ol>
          </nav>

          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-b border-border pb-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                By {post.author}
              </div>
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-semibold">
                {post.category}
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="w-full h-64 md:h-96 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl flex items-center justify-center text-8xl mb-12"
          >
            {post.image}
          </div>

          <div className="max-w-none mb-12">
            <ArticleBody content={post.content} />
          </div>

          <div className="p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20 text-center mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-2">Ready to take the next step?</h2>
            <p className="text-muted-foreground mb-6">
              Connect with our counsellors for guidance on courses, colleges and admission dates.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/apply"
                className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
              >
                Apply for Admission
              </Link>
              <Link
                href="/courses"
                className="inline-block px-8 py-3 bg-white border border-border font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors"
              >
                Browse Courses
              </Link>
            </div>
          </div>

          {relatedPosts.length > 0 && (
            <div className="border-t border-border pt-12">
              <h2 className="text-2xl font-bold text-foreground mb-8">Related Articles</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="p-6 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors group"
                  >
                    <p className="text-xs text-primary font-semibold mb-2">{related.category}</p>
                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                      {related.title}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      Read more <ArrowRight className="w-4 h-4" />
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
