import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CheckCircle2, Award, Users, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Siksha Wallah, our mission and vision, and how our counsellors guide students through course selection and college admission.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const achievements = [
    {
      icon: Users,
      stat: '500+',
      label: 'Students Guided',
      description: 'Successfully counseled and admitted'
    },
    {
      icon: Award,
      stat: '20+',
      label: 'Courses',
      description: 'Academic and professional programs'
    },
    {
      icon: TrendingUp,
      stat: '95%',
      label: 'Success Rate',
      description: 'Admission success rate'
    },
    {
      icon: Award,
      stat: '15+',
      label: 'Years',
      description: 'Industry experience'
    },
  ];

  const team = [
    {
      name: 'Dr. Vijay Sharma',
      role: 'Founder & Education Director',
      bio: 'Ph.D. in Education with 20+ years of experience in academic counseling.',
    },
    {
      name: 'Ms. Priya Verma',
      role: 'Senior Counselor',
      bio: 'Specialized in healthcare courses with excellent track record in nursing admissions.',
    },
    {
      name: 'Mr. Rakesh Kumar',
      role: 'Technical Advisor',
      bio: 'Expert in engineering and IT course admissions with industry connections.',
    },
    {
      name: 'Mrs. Anjali Singh',
      role: 'Student Support Lead',
      bio: 'Dedicated to providing continuous support to students throughout their journey.',
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              About Siksha Wallah
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Transforming educational dreams into reality with expert guidance and proven methodologies.
            </p>
          </div>

          {/* Our Story */}
          <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Siksha Wallah was founded with a single mission: to make quality education accessible and achievable for every student. We recognized that navigating the complex world of higher education requires expert guidance, personalized attention, and proven strategies.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Over the past 15 years, we have successfully guided over 500 students to their dream courses across various prestigious institutions. Our team of experienced counselors combines academic excellence with practical industry knowledge to provide the best guidance.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe that every student deserves the opportunity to excel in their chosen field, and we are committed to making that happen.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl p-8 h-80 flex items-center justify-center">
              <div className="text-6xl">🎓</div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide expert, personalized education counseling that empowers students to make informed decisions about their academic and career paths. We are committed to achieving 100% student satisfaction through ethical practices and proven methodologies.
              </p>
            </div>

            <div className="p-8 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl border border-accent/20">
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be India&apos;s most trusted education consultancy, recognized for transforming student dreams into successful realities. We envision creating a generation of empowered professionals who contribute meaningfully to society.
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Achievements</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={index}
                    className="p-6 bg-white rounded-xl border border-border/50 hover:shadow-md transition-shadow text-center"
                  >
                    <div className="flex justify-center mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <p className="text-3xl font-bold text-primary mb-1">{achievement.stat}</p>
                    <p className="font-semibold text-foreground mb-2">{achievement.label}</p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why Choose Siksha Wallah</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Expert Team: Counselors with 15+ years of industry experience',
                'Personalized Approach: Customized guidance for each student',
                'College Partnerships: Direct connections with 50+ institutions',
                'Comprehensive Support: From admission to placement and beyond',
                'Proven Track Record: 95% admission success rate',
                'Affordable Guidance: Quality counseling at reasonable costs',
                'Latest Information: Updated knowledge of course requirements',
                'After-Admission Support: Ongoing mentoring and career guidance',
              ].map((point, index) => (
                <div key={index} className="flex gap-4 p-4 bg-white rounded-lg border border-border/50">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-foreground">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Team</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="p-6 bg-white rounded-xl border border-border/50 hover:shadow-md transition-shadow text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">
                    👤
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-xs text-muted-foreground">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-2">Ready to Start Your Journey?</h3>
            <p className="text-muted-foreground mb-6">
              Let&apos;s work together to achieve your educational goals.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
