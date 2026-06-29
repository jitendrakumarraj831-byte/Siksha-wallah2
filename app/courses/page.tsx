import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, BookOpen, Briefcase, Clock, Award } from 'lucide-react';

export const metadata = {
  title: 'Courses',
  description: 'Explore 20+ professional and academic courses with our expert guidance and college partnerships.',
};

export default function CoursesPage() {
  const courseCategories = [
    {
      category: 'Teaching Courses',
      icon: BookOpen,
      description: 'Shape the future through education. Programs designed to develop skilled educators.',
      courses: [
        { name: 'B.Ed', duration: '2 Years', slug: 'bed', students: '450+', placement: '95%' },
        { name: 'D.El.Ed', duration: '2 Years', slug: 'deled', students: '320+', placement: '92%' },
      ],
    },
    {
      category: 'Health & Nursing',
      icon: Award,
      description: 'Compassionate care careers. Train to be healthcare professionals with international standards.',
      courses: [
        { name: 'ANM', duration: '2 Years', slug: 'anm', students: '280+', placement: '94%' },
        { name: 'GNM', duration: '3 Years', slug: 'gnm', students: '380+', placement: '96%' },
        { name: 'B.Sc Nursing', duration: '4 Years', slug: 'bsc-nursing', students: '520+', placement: '98%' },
      ],
    },
    {
      category: 'Pharmacy',
      icon: Briefcase,
      description: 'Healthcare innovation. Prepare for a rewarding career in pharmaceutical sciences.',
      courses: [
        { name: 'D.Pharmacy', duration: '2 Years', slug: 'd-pharmacy', students: '310+', placement: '91%' },
        { name: 'B.Pharmacy', duration: '4 Years', slug: 'b-pharmacy', students: '420+', placement: '93%' },
      ],
    },
    {
      category: 'Engineering & Technology',
      icon: BookOpen,
      description: 'Build the future. Master cutting-edge technology and IT skills.',
      courses: [
        { name: 'BCA', duration: '3 Years', slug: 'bca', students: '540+', placement: '96%' },
        { name: 'MCA', duration: '2 Years', slug: 'mca', students: '380+', placement: '94%' },
        { name: 'Polytechnic', duration: '3 Years', slug: 'polytechnic', students: '460+', placement: '89%' },
        { name: 'ITI', duration: '2 Years', slug: 'iti', students: '350+', placement: '87%' },
      ],
    },
    {
      category: 'Management',
      icon: Briefcase,
      description: 'Lead and inspire. Develop business acumen and leadership excellence.',
      courses: [
        { name: 'MBA', duration: '2 Years', slug: 'mba', students: '290+', placement: '92%' },
        { name: 'BBA', duration: '3 Years', slug: 'bba', students: '410+', placement: '90%' },
      ],
    },
    {
      category: 'Arts & Commerce',
      icon: BookOpen,
      description: 'Diverse opportunities. Explore humanities, commerce, and social sciences.',
      courses: [
        { name: 'BA', duration: '3 Years', slug: 'ba', students: '480+', placement: '85%' },
        { name: 'B.Com', duration: '3 Years', slug: 'b-com', students: '510+', placement: '88%' },
        { name: 'MA', duration: '2 Years', slug: 'ma', students: '220+', placement: '83%' },
        { name: 'M.Com', duration: '2 Years', slug: 'm-com', students: '260+', placement: '86%' },
      ],
    },
    {
      category: 'Science',
      icon: Award,
      description: 'Discover natural sciences. Build a foundation in pure science disciplines.',
      courses: [
        { name: 'B.Sc', duration: '3 Years', slug: 'b-sc', students: '390+', placement: '84%' },
      ],
    },
    {
      category: 'Law',
      icon: Briefcase,
      description: 'Justice and advocacy. Become a legal professional with comprehensive training.',
      courses: [
        { name: 'LLB', duration: '3 Years', slug: 'llb', students: '180+', placement: '89%' },
      ],
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-20 space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              <p className="text-sm font-semibold text-primary">Explore Programs</p>
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
              Our Comprehensive <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Course Programs</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
              Explore 20+ professional and academic courses with expert guidance, proven placement records, and college partnerships across India.
            </p>
          </div>

          {/* Courses Grid */}
          <div className="space-y-16">
            {courseCategories.map((category, categoryIndex) => {
              const CategoryIcon = category.icon;
              return (
                <div key={categoryIndex} className="space-y-8">
                  {/* Category Header */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                        <CategoryIcon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-foreground">{category.category}</h2>
                        <p className="text-sm text-muted-foreground mt-1">{category.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Courses Grid */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.courses.map((course, courseIndex) => (
                      <Link
                        key={courseIndex}
                        href={`/courses/${course.slug}`}
                        className="group relative overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                        <div className="relative p-7 bg-card rounded-xl border border-border hover:border-primary/30 shadow-sm hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px] space-y-5">
                          {/* Top Section */}
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                                {course.name}
                              </h3>
                              <div className="w-8 h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                            <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 duration-300" />
                          </div>

                          {/* Duration */}
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-primary/60" />
                            <p className="text-sm font-medium text-muted-foreground">{course.duration}</p>
                          </div>

                          {/* Stats */}
                          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
                            <div className="space-y-1">
                              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Students</p>
                              <p className="text-sm font-bold text-foreground">{course.students}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Placement</p>
                              <p className="text-sm font-bold text-primary">{course.placement}</p>
                            </div>
                          </div>

                          {/* Features */}
                          <div className="space-y-2 pt-2 border-t border-border">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-primary/60 flex-shrink-0" />
                              <span>Multiple college options</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-primary/60 flex-shrink-0" />
                              <span>Expert guidance included</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-20 p-10 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/5 rounded-2xl border border-primary/20 text-center space-y-4">
            <h3 className="text-3xl font-bold text-foreground">Confused About Which Course?</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our expert counselors will guide you to choose the perfect course based on your interests, skills, and career aspirations. Get personalized recommendations today.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl hover:shadow-lg shadow-md transition-all duration-300 hover:scale-105"
            >
              Schedule Free Consultation
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
