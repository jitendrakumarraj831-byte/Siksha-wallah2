import { Star } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: 'Priya Singh',
      course: 'B.Ed Graduate',
      image: 'PS',
      text: 'Siksha Wallah helped me navigate the entire admission process smoothly. Their expert guidance made all the difference in my career.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      course: 'BCA Student',
      image: 'RK',
      text: 'The counselors were extremely supportive and provided personalized attention. I feel confident about my future now.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Anjali Patel',
      course: 'Nursing Graduate',
      image: 'AP',
      text: 'Best decision to take guidance from Siksha Wallah. They have strong connections with top colleges.',
      rating: 5,
    },
    {
      id: 4,
      name: 'Akshay Sharma',
      course: 'MBA Graduate',
      image: 'AS',
      text: 'Professional approach and excellent support throughout the entire process. Highly recommended!',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="w-2 h-2 bg-primary rounded-full"></span>
            <p className="text-sm font-semibold text-primary">Success Stories</p>
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Student Testimonials
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Hear from our successful students about their journey with Siksha Wallah.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
              <div className="relative p-8 bg-card rounded-xl border border-border hover:border-primary/20 shadow-sm hover:shadow-xl transition-all duration-300 hover:translate-y-[-4px] space-y-5">
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-muted-foreground text-base leading-relaxed italic">
                  &quot;{testimonial.text}&quot;
                </p>

                <div className="flex items-center gap-4 pt-2 border-t border-border">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-sm group-hover:shadow-lg transition-shadow">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-bold text-foreground group-hover:text-primary transition-colors">
                      {testimonial.name}
                    </p>
                    <p className="text-xs font-medium text-muted-foreground">{testimonial.course}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
