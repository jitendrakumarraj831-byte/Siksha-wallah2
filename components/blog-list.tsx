'use client';

import Link from 'next/link';
import { Calendar, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { BlogPost } from '@/lib/blog';

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Client side search over a server rendered post list. The posts are passed in
 * as props so the full list is present in the initial HTML and stays crawlable.
 */
export function BlogList({ posts }: { posts: BlogPost[] }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query)
    );
  }, [posts, searchQuery]);

  return (
    <>
      <div className="relative max-w-xl mx-auto mb-12">
        <label htmlFor="blog-search" className="sr-only">
          Search articles
        </label>
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          id="blog-search"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search articles by title or category"
          className="w-full pl-12 pr-4 py-3 bg-white rounded-lg border border-border focus:border-primary focus:outline-none"
        />
      </div>

      {filteredPosts.length === 0 ? (
        <p className="text-center text-muted-foreground">
          No articles match your search. Try a different keyword.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-xl border border-border overflow-hidden hover:border-primary hover:shadow-md transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 text-sm">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-semibold">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {formatDate(post.date)}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-foreground mb-3">
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-muted-foreground mb-4">{post.excerpt}</p>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    By {post.author} &middot; {post.readTime}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-semibold text-primary hover:underline"
                  >
                    Read more
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
