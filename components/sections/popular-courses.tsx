import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function PopularCoursesSection() {
  const courses = [
    {
      id: 1,
      name: 'B.Ed',
      description: 'Bachelor of Education for aspiring teachers',
      students: '150+',
      duration: '2 Years',
      slug: 'bed',
    },
    {
      id: 2,
      name: 'D.El.Ed',
      description: 'Diploma in Elementary Education',
      students: '120+',
      duration: '2 Years',
      slug: 'deled',
    },
    {
      id: 3,
      name: 'B.Sc Nursing',
      description: 'Bachelor of Science in Nursing',
      students: '200+',
      duration: '4 Years',
      slug: 'bsc-nursing',
    },
    {
      id: 4,
      name: 'B.Pharmacy',
      description: 'Bachelor of Pharmacy',
      students: '180+',
      duration: '4 Years',
      slug: 'b-pharmacy',
    },
    {
      id: 5,
      name: 'MBA',
      description: 'Master of Business Administration',
      students: '95+',
      duration: '2 Years',
      slug: 'mba',
    },
    {
      id: 6,
      name: 'BCA',
      description: 'Bachelor of Computer Applications',
      students: '140+',
      duration: '3 Years',
      slug: 'bca',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Popular Courses
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore our most sought-after courses with proven placement rates and student success stories.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.slug}`}
              className="group p-6 bg-white rounded-xl border border-border hover:border-primary shadow-sm hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px]"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {course.name}
                  </h3>
                </div>
                <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <p className="text-sm text-muted-foreground mb-4">{course.description}</p>

              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="text-sm font-semibold text-foreground">{course.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Students</p>
                  <p className="text-sm font-semibold text-foreground">{course.students}</p>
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
