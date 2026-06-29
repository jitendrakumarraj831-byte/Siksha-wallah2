import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ArrowRight, CheckCircle2, Users, Clock, TrendingUp } from 'lucide-react';
import Link from 'next/link';

const courseDetails: Record<string, any> = {
  'bed': {
    name: 'Bachelor of Education (B.Ed)',
    duration: '2 Years',
    qualification: '12th pass with any stream',
    placement: '95%',
    avgSalary: '₹3.5 - 5 LPA',
    description: 'A comprehensive program designed to prepare dedicated educators for primary and secondary schools.',
    highlights: [
      'Theoretical knowledge of educational psychology',
      'Practical teaching experience',
      'Curriculum design expertise',
      'Government and private school placements',
      'Higher education opportunities',
      'Teacher certification programs',
    ],
    colleges: ['Delhi University', 'Jamia Millia Islamia', 'Delhi College of Education'],
    eligibility: 'Minimum 50% marks in 12th (45% for SC/ST)',
    admissionProcess: 'Merit-based or entrance exam',
    career: 'School Teacher, Educational Counselor, Curriculum Designer, Educational Administrator',
  },
  'bsc-nursing': {
    name: 'Bachelor of Science in Nursing',
    duration: '4 Years',
    qualification: '12th pass with Science (Physics, Chemistry, Biology)',
    placement: '98%',
    avgSalary: '₹4 - 6 LPA',
    description: 'Advanced nursing program with clinical training and international healthcare standards.',
    highlights: [
      'NURS standard curriculum',
      'Hospital training experience',
      'Patient care skills',
      'Critical care nursing',
      'Community health awareness',
      'International nursing opportunities',
    ],
    colleges: ['AIIMS Delhi', 'Maulana Azad Medical College', 'KGMU Lucknow'],
    eligibility: 'Minimum 60% marks in 12th with Science',
    admissionProcess: 'AIPNST entrance exam / NEET',
    career: 'Hospital Nurse, ICU Specialist, Community Health Worker, Nursing Educator, Abroad Opportunities',
  },
  'mba': {
    name: 'Master of Business Administration',
    duration: '2 Years',
    qualification: 'Bachelor\'s degree in any stream',
    placement: '92%',
    avgSalary: '₹8 - 15 LPA',
    description: 'Advanced management education with focus on business strategy, finance, and leadership.',
    highlights: [
      'Business management fundamentals',
      'Marketing and sales strategies',
      'Financial analysis and planning',
      'Strategic management',
      'Leadership development',
      'Corporate internships',
    ],
    colleges: ['Delhi University', 'IIM Partner Institutions', 'IIFM'],
    eligibility: 'Any bachelor\'s degree with 50% marks',
    admissionProcess: 'CAT / MAT / XAT entrance exam or merit-based',
    career: 'Business Manager, Marketing Executive, Financial Analyst, Corporate Executive, Consultant',
  },
  'bca': {
    name: 'Bachelor of Computer Applications',
    duration: '3 Years',
    qualification: '12th pass with Mathematics',
    placement: '96%',
    avgSalary: '₹4.5 - 7 LPA',
    description: 'Technology-focused program combining computer science theory with practical programming skills.',
    highlights: [
      'Programming languages mastery',
      'Web development',
      'Database management',
      'Software development lifecycle',
      'IT industry exposure',
      'Internship opportunities',
    ],
    colleges: ['Delhi University', 'IP University', 'Guru Gobind Singh IP University'],
    eligibility: 'Minimum 45% marks in 12th',
    admissionProcess: 'Merit-based or entrance exam',
    career: 'Software Developer, Web Developer, IT Consultant, System Administrator, Data Analyst',
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const course = courseDetails[slug];
  
  return {
    title: `${course?.name || 'Course'} - Siksha Wallah`,
    description: course?.description || 'Explore our courses with expert guidance.',
  };
}

export default async function CourseDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const course = courseDetails[slug];

  if (!course) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Course not found</h1>
            <Link href="/courses" className="text-primary hover:underline">
              Back to Courses
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16 space-y-6">
            <Link href="/courses" className="text-primary hover:text-primary/80 font-semibold inline-flex items-center gap-2 group">
              <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Courses
            </Link>
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
                {course.name}
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
                {course.description}
              </p>
            </div>
          </div>

          {/* Key Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            <div className="group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
              <div className="relative p-7 bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-300 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Duration</p>
                </div>
                <p className="text-3xl font-bold text-foreground">{course.duration}</p>
              </div>
            </div>

            <div className="group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
              <div className="relative p-7 bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-300 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Placement Rate</p>
                </div>
                <p className="text-3xl font-bold text-primary">{course.placement}</p>
              </div>
            </div>

            <div className="group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
              <div className="relative p-7 bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-300 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Average Salary</p>
                </div>
                <p className="text-3xl font-bold text-foreground">{course.avgSalary}</p>
              </div>
            </div>

            <div className="group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
              <div className="relative p-7 bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-300 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Qualification</p>
                </div>
                <p className="text-sm font-bold text-foreground leading-tight">{course.qualification}</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Highlights */}
              <div className="group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                <div className="relative p-8 bg-card rounded-xl border border-border hover:border-primary/20 transition-all duration-300">
                  <h2 className="text-2xl font-bold text-foreground mb-6">What You'll Learn</h2>
                  <ul className="space-y-4">
                    {course.highlights.map((highlight: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-foreground font-medium leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Eligibility */}
              <div className="group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                <div className="relative p-8 bg-card rounded-xl border border-border hover:border-primary/20 transition-all duration-300 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                      <span className="text-lg">✓</span>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Eligibility Criteria</h2>
                  </div>
                  <p className="text-foreground leading-relaxed text-lg">{course.eligibility}</p>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">Meeting these criteria ensures you can pursue this course successfully and be admitted to our partner colleges.</p>
                  </div>
                </div>
              </div>

              {/* Admission Process */}
              <div className="group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                <div className="relative p-8 bg-card rounded-xl border border-border hover:border-primary/20 transition-all duration-300 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                      <span className="text-lg">🎯</span>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Admission Process</h2>
                  </div>
                  <p className="text-foreground leading-relaxed text-lg">{course.admissionProcess}</p>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">Our counselors will guide you through the entire admission process and help you prepare for entrance exams if required.</p>
                  </div>
                </div>
              </div>

              {/* Career Paths */}
              <div className="group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                <div className="relative p-8 bg-card rounded-xl border border-border hover:border-primary/20 transition-all duration-300 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                      <span className="text-lg">💼</span>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Career Opportunities</h2>
                  </div>
                  <p className="text-foreground leading-relaxed text-lg">{course.career}</p>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">Graduates of this course have excellent career prospects both in India and internationally.</p>
                  </div>
                </div>
              </div>

              {/* Partner Colleges */}
              <div className="group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                <div className="relative p-8 bg-card rounded-xl border border-border hover:border-primary/20 transition-all duration-300 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                      <span className="text-lg">🏫</span>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Partner Colleges</h2>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">We have partnerships with top-tier institutions across India:</p>
                  <div className="space-y-3">
                    {course.colleges.map((college: string, index: number) => (
                      <div key={index} className="flex items-center gap-3 p-4 bg-gradient-to-r from-primary/10 to-transparent rounded-lg border border-primary/10 hover:border-primary/30 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent"></div>
                        <span className="font-semibold text-foreground">{college}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">We assist with applications and admissions to all these partner institutions.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-5">
                {/* Main CTA */}
                <div className="p-8 bg-gradient-to-br from-primary via-primary to-accent rounded-2xl text-white shadow-lg space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">Ready to Enroll?</h3>
                    <p className="text-sm opacity-95 leading-relaxed">
                      Join hundreds of successful students. Get personalized guidance from our expert counselors.
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="block text-center px-6 py-3 bg-white text-primary font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
                  >
                    Schedule Free Consultation
                  </Link>
                </div>

                {/* Quick Facts */}
                <div className="p-6 bg-card rounded-xl border border-border space-y-4">
                  <h4 className="font-bold text-foreground flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Quick Facts
                  </h4>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Duration</p>
                      <p className="text-foreground font-bold">{course.duration}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Eligibility</p>
                      <p className="text-sm text-foreground">{course.qualification}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Placement</p>
                      <p className="text-lg font-bold text-primary">{course.placement}</p>
                    </div>
                  </div>
                </div>

                {/* Contact Options */}
                <div className="p-6 bg-card rounded-xl border border-border space-y-4">
                  <h4 className="font-bold text-foreground flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    Connect With Us
                  </h4>
                  <a
                    href="tel:+919876543210"
                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-primary/10 to-transparent rounded-lg hover:from-primary/20 transition-colors group border border-primary/10"
                  >
                    <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                      <span className="text-primary font-bold">📞</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground font-semibold">Call Us</p>
                      <p className="font-bold text-foreground truncate">+91 98765 43210</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>

                  <a
                    href="https://wa.me/919876543210"
                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-500/10 to-transparent rounded-lg hover:from-green-500/20 transition-colors group border border-green-500/10"
                  >
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                      <span className="text-lg">💬</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground font-semibold">WhatsApp</p>
                      <p className="font-bold text-foreground">Message Us</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>

                {/* Info Box */}
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <p className="text-xs text-foreground leading-relaxed">
                    <strong>100% Free Consultation.</strong> Our counselors will help you understand the course, admission process, and career options.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
