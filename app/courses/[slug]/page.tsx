import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BookOpen, CheckCircle2, Clock, GraduationCap, ListChecks } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { JsonLd } from '@/components/json-ld';
import { courses, getCourse } from '@/lib/courses';
import { SITE_NAME, absoluteUrl } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-renders every course page so Google is served static HTML on first crawl. */
export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);

  if (!course) {
    return { title: 'Course Not Found', robots: { index: false, follow: true } };
  }

  const title = `${course.shortName} Course - Eligibility, Duration & Admission`;

  return {
    title,
    description: course.description,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: course.description,
      url: absoluteUrl(`/courses/${course.slug}`),
      type: 'article',
    },
  };
}

export default async function CourseDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourse(slug);

  // Returning a real 404 (instead of a 200 "not found" page) keeps unknown
  // slugs out of the index as soft 404s.
  if (!course) {
    notFound();
  }

  const courseUrl = absoluteUrl(`/courses/${course.slug}`);

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.description,
    url: courseUrl,
    educationalLevel: course.level,
    provider: {
      '@type': 'EducationalOrganization',
      name: SITE_NAME,
      url: absoluteUrl('/'),
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      courseWorkload: course.duration,
    },
    coursePrerequisites: course.eligibility,
    occupationalCategory: course.career,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Courses', item: absoluteUrl('/courses') },
      { '@type': 'ListItem', position: 3, name: course.shortName, item: courseUrl },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: course.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  const stats = [
    { icon: Clock, label: 'Duration', value: course.duration },
    { icon: GraduationCap, label: 'Course Level', value: course.level },
    { icon: ListChecks, label: 'Eligibility', value: course.eligibility },
    { icon: BookOpen, label: 'Admission', value: course.admissionProcess },
  ];

  return (
    <>
      <JsonLd data={courseSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/courses" className="hover:text-primary transition-colors">
                  Courses
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground font-medium">{course.shortName}</li>
            </ol>
          </nav>

          {/* Header */}
          <div className="mb-12">
            <p className="text-sm font-semibold text-primary mb-2">{course.category}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{course.name}</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">{course.description}</p>
          </div>

          {/* Key Facts */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-6 bg-gradient-to-br from-primary/10 to-transparent rounded-xl border border-primary/20"
              >
                <stat.icon className="w-6 h-6 text-primary mb-3" />
                <p className="text-sm font-semibold text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-base font-medium text-foreground">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* Overview */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  About the {course.shortName} course
                </h2>
                <div className="space-y-4">
                  {course.overview.map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              {/* Highlights */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">Course highlights</h2>
                <ul className="space-y-3">
                  {course.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Subjects */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">What you will study</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {course.subjects.map((subject) => (
                    <div
                      key={subject}
                      className="p-4 bg-secondary/40 rounded-lg border border-border text-sm text-foreground"
                    >
                      {subject}
                    </div>
                  ))}
                </div>
              </section>

              {/* Career */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Career options after {course.shortName}
                </h2>
                <ul className="space-y-3">
                  {course.career.map((option) => (
                    <li key={option} className="flex gap-3 text-muted-foreground">
                      <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* FAQs */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  {course.shortName} frequently asked questions
                </h2>
                <div className="space-y-4">
                  {course.faqs.map((faq) => (
                    <div key={faq.question} className="p-6 bg-white rounded-xl border border-border">
                      <h3 className="font-bold text-foreground mb-2">{faq.question}</h3>
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
                <h2 className="text-xl font-bold text-foreground mb-2">
                  Apply for {course.shortName}
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Send us your details and a counsellor will call you with a shortlist of colleges
                  and the current admission schedule.
                </p>
                <Link
                  href="/apply"
                  className="block text-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors mb-3"
                >
                  Start Application
                </Link>
                <Link
                  href="/contact"
                  className="block text-center px-6 py-3 bg-white border border-border font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors"
                >
                  Talk to a Counsellor
                </Link>
              </div>

              <div className="p-6 bg-white rounded-xl border border-border">
                <h2 className="text-lg font-bold text-foreground mb-4">Related courses</h2>
                <ul className="space-y-3">
                  {courses
                    .filter((item) => item.category === course.category && item.slug !== course.slug)
                    .slice(0, 5)
                    .map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/courses/${item.slug}`}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {item.shortName} - {item.duration}
                        </Link>
                      </li>
                    ))}
                  <li>
                    <Link
                      href="/courses"
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      View all courses
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
