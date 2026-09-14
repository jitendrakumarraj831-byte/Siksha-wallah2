import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, GraduationCap } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { JsonLd } from '@/components/json-ld';
import { courseCategories, courses } from '@/lib/courses';
import { SITE_NAME, absoluteUrl } from '@/lib/site';

const title = 'Courses';
const description = `Browse ${courses.length}+ teaching, nursing, paramedical, pharmacy, technology, management, commerce and law courses with eligibility, duration and admission details.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/courses' },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: absoluteUrl('/courses'),
    type: 'website',
  },
};

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `Courses offered by ${SITE_NAME}`,
  itemListElement: courses.map((course, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: course.name,
    url: absoluteUrl(`/courses/${course.slug}`),
  })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
    { '@type': 'ListItem', position: 2, name: 'Courses', item: absoluteUrl('/courses') },
  ],
};

export default function CoursesPage() {
  return (
    <>
      <JsonLd data={itemListSchema} />
      <JsonLd data={breadcrumbSchema} />
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Our Courses
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              {description}
            </p>
          </div>

          <div className="space-y-12">
            {courseCategories.map((group) => (
              <section key={group.category} aria-labelledby={`category-${group.category.replace(/\W+/g, '-').toLowerCase()}`}>
                <h2
                  id={`category-${group.category.replace(/\W+/g, '-').toLowerCase()}`}
                  className="text-2xl font-bold text-foreground mb-6 pb-4 border-b border-border"
                >
                  {group.category}
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.courses.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/courses/${course.slug}`}
                      className="group p-6 bg-white rounded-xl border border-border hover:border-primary shadow-sm hover:shadow-md transition-all duration-300 hover:translate-y-[-4px]"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                            {course.shortName}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">{course.name}</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      </div>

                      <div className="space-y-2 pt-4 border-t border-border">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <GraduationCap className="w-4 h-4 text-primary flex-shrink-0" />
                          {course.level}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Not sure which course is right for you?
            </h2>
            <p className="text-muted-foreground mb-6">
              Our counsellors help you choose a course based on your marks, interests and budget.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/apply"
                className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
              >
                Apply for Admission
              </Link>
              <Link
                href="/contact"
                className="inline-block px-8 py-3 border border-border bg-white font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors"
              >
                Get Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
