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
          <div className="mb-12">
            <Link href="/courses" className="text-primary hover:text-primary/80 font-semibold mb-4 inline-flex items-center gap-2">
              ← Back to Courses
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{course.name}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">{course.description}</p>
          </div>

          {/* Key Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="p-6 bg-gradient-to-br from-primary/10 to-transparent rounded-xl border border-primary/20">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-5 h-5 text-primary" />
                <p className="text-sm text-muted-foreground">Duration</p>
              </div>
              <p className="text-2xl font-bold text-foreground">{course.duration}</p>
            </div>

            <div className="p-6 bg-gradient-to-br from-primary/10 to-transparent rounded-xl border border-primary/20">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <p className="text-sm text-muted-foreground">Placement</p>
              </div>
              <p className="text-2xl font-bold text-foreground">{course.placement}</p>
            </div>

            <div className="p-6 bg-gradient-to-br from-primary/10 to-transparent rounded-xl border border-primary/20">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-primary" />
                <p className="text-sm text-muted-foreground">Avg Salary</p>
              </div>
              <p className="text-2xl font-bold text-foreground">{course.avgSalary}</p>
            </div>

            <div className="p-6 bg-gradient-to-br from-primary/10 to-transparent rounded-xl border border-primary/20">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <p className="text-sm text-muted-foreground">Qualification</p>
              </div>
              <p className="text-sm font-bold text-foreground">{course.qualification}</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Highlights */}
              <div className="p-8 bg-white rounded-xl border border-border/50">
                <h2 className="text-2xl font-bold text-foreground mb-6">Course Highlights</h2>
                <ul className="space-y-4">
                  {course.highlights.map((highlight: string, index: number) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Eligibility */}
              <div className="p-8 bg-white rounded-xl border border-border/50">
                <h2 className="text-2xl font-bold text-foreground mb-6">Eligibility Criteria</h2>
                <p className="text-foreground leading-relaxed">{course.eligibility}</p>
              </div>

              {/* Admission Process */}
              <div className="p-8 bg-white rounded-xl border border-border/50">
                <h2 className="text-2xl font-bold text-foreground mb-6">Admission Process</h2>
                <p className="text-foreground leading-relaxed">{course.admissionProcess}</p>
              </div>

              {/* Career Paths */}
              <div className="p-8 bg-white rounded-xl border border-border/50">
                <h2 className="text-2xl font-bold text-foreground mb-6">Career Opportunities</h2>
                <p className="text-foreground leading-relaxed">{course.career}</p>
              </div>

              {/* Partner Colleges */}
              <div className="p-8 bg-white rounded-xl border border-border/50">
                <h2 className="text-2xl font-bold text-foreground mb-6">Partner Colleges</h2>
                <div className="space-y-3">
                  {course.colleges.map((college: string, index: number) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="font-semibold text-foreground">{college}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-4">
                <div className="p-6 bg-gradient-to-br from-primary to-primary/80 rounded-xl text-white">
                  <h3 className="text-xl font-bold mb-3">Interested in this course?</h3>
                  <p className="text-sm mb-4 opacity-90">
                    Get personalized guidance from our expert counselors.
                  </p>
                  <Link
                    href="/contact"
                    className="block text-center px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Get Free Consultation
                  </Link>
                </div>

                {/* Contact Card */}
                <div className="p-6 bg-white rounded-xl border border-border space-y-4">
                  <h4 className="font-semibold text-foreground">Need Help?</h4>
                  <a
                    href="tel:+919876543210"
                    className="flex items-center gap-3 p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <span className="text-primary font-bold">📞</span>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Call Us</p>
                      <p className="font-semibold text-foreground">+91 98765 43210</p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/919876543210"
                    className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                      <span className="text-green-600 font-bold">💬</span>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">WhatsApp</p>
                      <p className="font-semibold text-foreground">Message Us</p>
                    </div>
                  </a>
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
