import Link from 'next/link';
import { Phone, Mail } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-r from-primary to-primary/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
          Ready to Transform Your Future?
        </h2>
        <p className="text-lg text-white/80 mb-8 text-balance">
          Join 500+ successful students who have achieved their educational goals with Siksha Wallah. Get your free personalized consultation today!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-lg"
          >
            Start Your Journey
          </Link>
          <a
            href="tel:+919876543210"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
          >
            <Phone className="w-5 h-5" />
            Call Us Now
          </a>
        </div>

        {/* Alternative Contact */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <p className="text-xs text-white/70">Email Us</p>
              <a href="mailto:info@sikshawalah.com" className="text-white font-semibold hover:underline">
                info@sikshawalah.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <p className="text-xs text-white/70">WhatsApp</p>
              <a href="https://wa.me/919876543210" className="text-white font-semibold hover:underline">
                +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
