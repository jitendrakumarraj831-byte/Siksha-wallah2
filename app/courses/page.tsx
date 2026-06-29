import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Courses',
  description: 'Explore 20+ professional and academic courses with our expert guidance and college partnerships.',
};

export default function CoursesPage() {
  const courseCategories = [
    {
      category: 'Teaching Courses',
      courses: [
        { name: 'B.Ed', duration: '2 Years', slug: 'bed' },
        { name: 'D.El.Ed', duration: '2 Years', slug: 'deled' },
      ],
    },
    {
      category: 'Health & Nursing',
      courses: [
        { name: 'ANM', duration: '2 Years', slug: 'anm' },
        { name: 'GNM', duration: '3 Years', slug: 'gnm' },
        { name: 'B.Sc Nursing', duration: '4 Years', slug: 'bsc-nursing' },
      ],
    },
    {
      category: 'Pharmacy',
      courses: [
        { name: 'D.Pharmacy', duration: '2 Years', slug: 'd-pharmacy' },
        { name: 'B.Pharmacy', duration: '4 Years', slug: 'b-pharmacy' },
      ],
    },
    {
      category: 'Engineering & Technology',
      courses: [
        { name: 'BCA', duration: '3 Years', slug: 'bca' },
        { name: 'MCA', duration: '2 Years', slug: 'mca' },
        { name: 'Polytechnic', duration: '3 Years', slug: 'polytechnic' },
        { name: 'ITI', duration: '2 Years', slug: 'iti' },
      ],
    },
    {
      category: 'Management',
      courses: [
        { name: 'MBA', duration: '2 Years', slug: 'mba' },
        { name: 'BBA', duration: '3 Years', slug: 'bba' },
      ],
    },
    {
      category: 'Arts & Commerce',
      courses: [
        { name: 'BA', duration: '3 Years', slug: 'ba' },
        { name: 'B.Com', duration: '3 Years', slug: 'b-com' },
        { name: 'MA', duration: '2 Years', slug: 'ma' },
        { name: 'M.Com', duration: '2 Years', slug: 'm-com' },
      ],
    },
    {
      category: 'Science',
      courses: [
        { name: 'B.Sc', duration: '3 Years', slug: 'b-sc' },
      ],
    },
    {
      category: 'Law',
      courses: [
        { name: 'LLB', duration: '3 Years', slug: 'llb' },
      ],
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Our Courses
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Explore 20+ professional and academic courses with expert guidance and proven placement records.
            </p>
          </div>

          {/* Courses Grid */}
          <div className="space-y-12">
            {courseCategories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-2xl font-bold text-foreground mb-6 pb-4 border-b border-border">
                  {category.category}
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.courses.map((course, courseIndex) => (
                    <Link
                      key={courseIndex}
                      href={`/courses/${course.slug}`}
                      className="group p-6 bg-white rounded-xl border border-border hover:border-primary shadow-sm hover:shadow-md transition-all duration-300 hover:translate-y-[-4px]"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                            {course.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">Duration: {course.duration}</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>

                      <div className="space-y-2 pt-4 border-t border-border">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          Multiple college options
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          Expert guidance available
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-2">Can't decide which course is right for you?</h3>
            <p className="text-muted-foreground mb-6">
              Our counselors will help you choose the perfect course based on your interests and career goals.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Get Free Consultation
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
