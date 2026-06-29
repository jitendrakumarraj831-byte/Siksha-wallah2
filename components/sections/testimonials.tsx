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
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Student Testimonials
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Hear from our successful students about their journey with Siksha Wallah.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border/50"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.course}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
