import Link from 'next/link';
import { Phone, Mail, Clock, Facebook, Linkedin, Twitter } from 'lucide-react';
import { CONTACT, DEVELOPER, SITE_NAME, formatPhone } from '@/lib/site';
import { courses, featuredCourseSlugs } from '@/lib/courses';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Courses', href: '/courses' },
    { label: 'Apply for Admission', href: '/apply' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];

  // Linking the main course pages from every page of the site gives them a
  // crawl path. Pages reachable only from the sitemap tend to sit in Search
  // Console as "Discovered - currently not indexed".
  const footerCourses = featuredCourseSlugs
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter((course): course is NonNullable<typeof course> => Boolean(course));

  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">SW</span>
              </div>
              <p className="text-xl font-bold">{SITE_NAME}</p>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              Education consultancy providing free counselling and admission guidance for teaching,
              nursing, paramedical, pharmacy, technology, management and law courses.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-gray-300 hover:text-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-300 hover:text-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-gray-300 hover:text-primary transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-bold text-lg mb-4">Quick Links</h2>
            <nav aria-label="Footer">
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-300 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Popular Courses */}
          <div>
            <h2 className="font-bold text-lg mb-4">Popular Courses</h2>
            <ul className="space-y-3">
              {footerCourses.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="text-sm text-gray-300 hover:text-primary transition-colors"
                  >
                    {course.shortName} Admission
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/courses"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  View all courses
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="font-bold text-lg mb-4">Contact</h2>
            <div className="space-y-4">
              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  {CONTACT.phones.map((phone) => (
                    <p key={phone} className="text-sm text-gray-300">
                      <a href={`tel:${phone}`} className="hover:text-primary transition-colors">
                        {formatPhone(phone)}
                      </a>
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-gray-300">
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="hover:text-primary transition-colors"
                    >
                      {CONTACT.email}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div>
                  {CONTACT.hours.map((slot) => (
                    <p key={slot.days} className="text-sm text-gray-300">
                      {slot.days}: {slot.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700"></div>

        {/* Bottom Footer */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-300 text-center md:text-left">
            &copy; {currentYear} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy-policy"
              className="text-sm text-gray-300 hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-conditions"
              className="text-sm text-gray-300 hover:text-primary transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

        {/* Developer Credit */}
        <div className="mt-6 pt-6 border-t border-gray-700">
          <p className="text-sm text-gray-300 text-center">
            Design and Developed by{' '}
            <span className="font-semibold text-white">{DEVELOPER.name}</span>{' '}
            {DEVELOPER.phones.map((phone, index) => (
              <span key={phone}>
                {index > 0 && <span className="text-gray-500">, </span>}
                <a href={`tel:${phone}`} className="hover:text-primary transition-colors">
                  {phone}
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
