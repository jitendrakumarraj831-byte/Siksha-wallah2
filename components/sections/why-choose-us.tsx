import { Award, Users, BookMarked, Zap, TrendingUp, Clock } from 'lucide-react';

export function WhyChooseUsSection() {
  const features = [
    {
      icon: Award,
      title: 'Expert Guidance',
      description: 'Certified consultants with 15+ years of experience in education industry.',
    },
    {
      icon: Users,
      title: 'Personalized Approach',
      description: 'Customized counseling sessions tailored to individual goals and abilities.',
    },
    {
      icon: BookMarked,
      title: 'Comprehensive Courses',
      description: 'Guidance for 20+ different academic and professional courses.',
    },
    {
      icon: Zap,
      title: 'Quick Admission',
      description: 'Fast-track admission process with direct college partnerships.',
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Focus on long-term career development and skill enhancement.',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock support for all your queries and concerns.',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Why Choose Siksha Wallah?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            We combine expertise, personalized attention, and proven track record to make your educational dreams a reality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border/50"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
