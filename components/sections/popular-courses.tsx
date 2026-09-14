import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { courses, featuredCourseSlugs } from '@/lib/courses';

export function PopularCoursesSection() {
  // Driven by the shared catalogue so home page links can never point at a
  // course page that does not exist.
  const popularCourses = featuredCourseSlugs
    .slice(0, 6)
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter((course): course is NonNullable<typeof course> => Boolean(course));

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Popular Courses
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            The courses students ask us about most, with eligibility and admission details on every
            page.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularCourses.map((course) => (
            <Link
              key={course.slug}
              href={`/courses/${course.slug}`}
              className="group p-6 bg-white rounded-xl border border-border hover:border-primary shadow-sm hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px]"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {course.shortName}
                </h3>
                <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
              </div>

              <p className="text-sm text-muted-foreground mb-4">{course.name}</p>

              <div className="flex items-center gap-6 pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="text-sm font-semibold text-foreground">{course.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Level</p>
                  <p className="text-sm font-semibold text-foreground">{course.level}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
          >
            View All Courses
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
