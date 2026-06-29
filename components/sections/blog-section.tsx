import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';

export function BlogSection() {
  const blogs = [
    {
      id: 1,
      title: 'How to Choose the Right Course for Your Future',
      excerpt: 'Explore the key factors to consider when selecting an academic or professional course that aligns with your career goals.',
      date: '2024-06-20',
      category: 'Career Guidance',
      slug: 'choose-right-course',
    },
    {
      id: 2,
      title: 'Top Tips for Cracking Nursing Entrance Exams',
      excerpt: 'Learn effective strategies and study techniques to excel in nursing entrance exams and secure admission in top colleges.',
      date: '2024-06-18',
      category: 'Exam Tips',
      slug: 'nursing-entrance-tips',
    },
    {
      id: 3,
      title: 'Understanding B.Ed Admission Process in 2024',
      excerpt: 'A comprehensive guide to the B.Ed admission process, eligibility criteria, and important dates you need to know.',
      date: '2024-06-15',
      category: 'Admission Guide',
      slug: 'bed-admission-guide',
    },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Latest Blogs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Stay updated with our latest articles on education, careers, and admission tips.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-border/50 group"
            >
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl text-primary/20 font-bold mb-2">📰</div>
                  <p className="text-sm text-muted-foreground">{blog.category}</p>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                    {blog.category}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{blog.excerpt}</p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {formatDate(blog.date)}
                  </div>
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="text-primary font-semibold text-sm group-hover:gap-2 gap-0 flex items-center transition-all"
                  >
                    Read
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
          >
            Read All Articles
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
