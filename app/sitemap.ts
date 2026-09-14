import { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blog';
import { courses } from '@/lib/courses';
import { absoluteUrl } from '@/lib/site';

/**
 * Every URL here must resolve to a real, indexable page. Listing URLs that do
 * not exist makes Google spend crawl budget on soft 404s and is one of the
 * reasons real pages end up "Discovered - currently not indexed".
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { path: '/', changeFrequency: 'weekly' as const, priority: 1 },
    { path: '/courses', changeFrequency: 'weekly' as const, priority: 0.9 },
    { path: '/apply', changeFrequency: 'monthly' as const, priority: 0.9 },
    { path: '/about', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: '/contact', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: '/blog', changeFrequency: 'weekly' as const, priority: 0.7 },
    { path: '/gallery', changeFrequency: 'monthly' as const, priority: 0.6 },
    { path: '/privacy-policy', changeFrequency: 'yearly' as const, priority: 0.3 },
    { path: '/terms-conditions', changeFrequency: 'yearly' as const, priority: 0.3 },
  ].map(({ path, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const coursePages: MetadataRoute.Sitemap = courses.map((course) => ({
    url: absoluteUrl(`/courses/${course.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticPages, ...coursePages, ...blogPages];
}
