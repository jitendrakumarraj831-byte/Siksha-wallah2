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
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="w-2 h-2 bg-primary rounded-full"></span>
            <p className="text-sm font-semibold text-primary">Why Us</p>
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Why Choose Siksha Wallah?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            We combine expertise, personalized attention, and proven track record to make your educational dreams a reality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                <div className="relative p-7 bg-card rounded-xl border border-border hover:border-primary/20 shadow-sm hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px] space-y-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/10 rounded-xl flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
