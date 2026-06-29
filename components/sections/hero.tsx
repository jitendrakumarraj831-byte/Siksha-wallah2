import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/8 rounded-full border border-primary/20">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              <p className="text-sm font-semibold text-primary">Welcome to Siksha Wallah</p>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground text-balance leading-tight">
              Your Gateway to <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Premium Education</span>
            </h1>
            
            <p className="text-lg text-muted-foreground text-balance leading-relaxed max-w-2xl">
              Expert education consultancy providing personalized guidance for B.Ed, D.El.Ed, nursing, pharmacy, engineering, and professional courses.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl hover:shadow-xl shadow-lg transition-all duration-300 hover:scale-105"
              >
                Get Free Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary/5 transition-all duration-300"
              >
                <BookOpen className="w-5 h-5" />
                Explore Courses
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="space-y-1">
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm font-medium text-muted-foreground">Students Guided</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-primary">20+</p>
                <p className="text-sm font-medium text-muted-foreground">Courses</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-sm font-medium text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hidden md:flex items-center justify-center animate-slide-left">
            <div className="relative w-full max-w-md h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 rounded-2xl blur-2xl"></div>
              <div className="absolute inset-6 bg-gradient-to-br from-white to-secondary rounded-2xl shadow-2xl border border-primary/10 p-12 flex flex-col items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6">
                  <BookOpen className="w-12 h-12 text-primary" />
                </div>
                <p className="text-foreground font-bold text-lg text-center mb-2">Your Future Starts</p>
                <p className="text-muted-foreground text-sm text-center">Join hundreds of successful students</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
