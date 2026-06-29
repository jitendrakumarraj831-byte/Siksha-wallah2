import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Facebook, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">SW</span>
              </div>
              <h3 className="text-xl font-bold">Siksha Wallah</h3>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              Premium education consultancy providing expert guidance for various professional and academic courses.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <nav className="space-y-3">
              <Link href="/" className="text-sm text-gray-300 hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-sm text-gray-300 hover:text-primary transition-colors">
                About Us
              </Link>
              <Link href="/courses" className="text-sm text-gray-300 hover:text-primary transition-colors">
                Courses
              </Link>
              <Link href="/gallery" className="text-sm text-gray-300 hover:text-primary transition-colors">
                Gallery
              </Link>
            </nav>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-lg mb-4">Resources</h4>
            <nav className="space-y-3">
              <Link href="/blog" className="text-sm text-gray-300 hover:text-primary transition-colors">
                Blog
              </Link>
              <Link href="/privacy-policy" className="text-sm text-gray-300 hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-conditions" className="text-sm text-gray-300 hover:text-primary transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/contact" className="text-sm text-gray-300 hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-gray-300">+91 98765 43210</p>
                  <p className="text-sm text-gray-300">+91 98765 43211</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-gray-300">info@sikshawalah.com</p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-gray-300">123 Education Complex,</p>
                  <p className="text-sm text-gray-300">Delhi, India - 110001</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-gray-300">Mon - Fri: 9AM - 6PM</p>
                  <p className="text-sm text-gray-300">Sat - Sun: 10AM - 4PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700"></div>

        {/* Bottom Footer */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-300">
            © {currentYear} Siksha Wallah. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-sm text-gray-300 hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="text-sm text-gray-300 hover:text-primary transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
