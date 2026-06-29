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
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="w-2 h-2 bg-primary rounded-full"></span>
            <p className="text-sm font-semibold text-primary">Explore Programs</p>
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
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
              className="group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
              <div className="relative p-7 bg-card rounded-xl border border-border hover:border-primary/30 shadow-sm hover:shadow-xl transition-all duration-300 hover:translate-y-[-4px] space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {course.name}
                    </h3>
                    <div className="w-8 h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 duration-300" />
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed">{course.description}</p>

                <div className="flex items-center gap-4 pt-2 border-t border-border">
                  <div className="space-y-0.5 flex-1">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Duration</p>
                    <p className="text-sm font-bold text-foreground">{course.duration}</p>
                  </div>
                  <div className="w-px h-8 bg-border"></div>
                  <div className="space-y-0.5 flex-1">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Students</p>
                    <p className="text-sm font-bold text-foreground">{course.students}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl hover:shadow-lg shadow-md transition-all duration-300 hover:scale-105"
          >
            View All Courses
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
