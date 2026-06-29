'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { Calendar, Search } from 'lucide-react';
import { useState } from 'react';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const blogPosts = [
    {
      id: 1,
      title: 'How to Choose the Right Course for Your Future',
      excerpt: 'Explore the key factors to consider when selecting an academic or professional course that aligns with your career goals.',
      content: 'Choosing the right course is one of the most important decisions in your educational journey. Consider your interests, strengths, and market demand. Our counselors can help you make an informed decision.',
      date: '2024-06-20',
      category: 'Career Guidance',
      author: 'Priya Singh',
      slug: 'choose-right-course',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'Top Tips for Cracking Nursing Entrance Exams',
      excerpt: 'Learn effective strategies and study techniques to excel in nursing entrance exams and secure admission in top colleges.',
      content: 'Nursing entrance exams require dedicated preparation. Focus on core concepts, practice mock tests, and maintain consistency. We provide comprehensive coaching for all major nursing entrance exams.',
      date: '2024-06-18',
      category: 'Exam Tips',
      author: 'Dr. Rajesh Kumar',
      slug: 'nursing-entrance-tips',
      readTime: '7 min read',
    },
    {
      id: 3,
      title: 'Understanding B.Ed Admission Process in 2024',
      excerpt: 'A comprehensive guide to the B.Ed admission process, eligibility criteria, and important dates you need to know.',
      content: 'The B.Ed admission process varies by state and university. Understanding the requirements and timeline helps you plan better. Get complete details about eligibility, application dates, and selection criteria.',
      date: '2024-06-15',
      category: 'Admission Guide',
      author: 'Ms. Anjali Patel',
      slug: 'bed-admission-guide',
      readTime: '8 min read',
    },
    {
      id: 4,
      title: 'Career Prospects in MBA Program',
      excerpt: 'Discover the diverse career opportunities available after completing an MBA degree.',
      content: 'MBA graduates have access to numerous career paths across industries. From management consulting to entrepreneurship, explore the possibilities that await MBA professionals.',
      date: '2024-06-12',
      category: 'Career Guidance',
      author: 'Mr. Akshay Sharma',
      slug: 'mba-career-prospects',
      readTime: '6 min read',
    },
    {
      id: 5,
      title: 'Study Strategies for BCA Success',
      excerpt: 'Master the art of studying for computer applications with proven techniques and resources.',
      content: 'BCA requires a balance of theoretical knowledge and practical coding skills. Develop a structured study plan that covers both aspects for better success.',
      date: '2024-06-10',
      category: 'Study Tips',
      author: 'Ms. Priya Verma',
      slug: 'bca-study-strategies',
      readTime: '6 min read',
    },
    {
      id: 6,
      title: 'Scholarship Opportunities for Higher Education',
      excerpt: 'Explore various scholarship options available for your higher education journey.',
      content: 'Many scholarships are available for meritorious and financially challenged students. Learn about government schemes and institutional scholarships that can support your education.',
      date: '2024-06-08',
      category: 'Scholarships',
      author: 'Mr. Vikram Singh',
      slug: 'scholarship-opportunities',
      readTime: '7 min read',
    },
  ];

  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));

  const filteredPosts = blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32 bg-secondary/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Our Blog
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Stay updated with expert insights on education, careers, and student success.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Category Tags */}
          <div className="mb-12 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 bg-white rounded-full border border-border text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Posts */}
          <div className="space-y-8">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <article key={post.id} className="p-6 bg-white rounded-xl border border-border/50 hover:border-primary hover:shadow-md transition-all group">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Image Placeholder */}
                    <div className="w-full md:w-48 h-48 md:h-32 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex-shrink-0 flex items-center justify-center text-3xl">
                      📰
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                          {post.category}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {formatDate(post.date)}
                        </div>
                        <span className="text-xs text-muted-foreground">{post.readTime}</span>
                      </div>

                      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h2>

                      <p className="text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>

                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">By {post.author}</p>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="text-primary font-semibold text-sm group-hover:gap-2 gap-0 flex items-center transition-all"
                        >
                          Read More →
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No articles found matching your search.</p>
              </div>
            )}
          </div>

          {/* Pagination could be added here if needed */}
        </div>
      </main>
      <Footer />
    </>
  );
}
