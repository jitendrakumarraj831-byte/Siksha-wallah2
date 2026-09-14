'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { courses } from '@/lib/courses';
import { CONTACT } from '@/lib/site';

/**
 * Enquiry form for the contact page. There is no backend, so the completed
 * enquiry is handed over to the counsellor on WhatsApp rather than silently
 * discarded.
 */
export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = useMemo(() => {
    const lines = [
      'Enquiry from the Siksha Wallah website',
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      formData.email ? `Email: ${formData.email}` : '',
      formData.course ? `Course: ${formData.course}` : '',
      formData.message ? `Message: ${formData.message}` : '',
    ].filter(Boolean);

    const number = CONTACT.phones[0].replace(/\D/g, '');
    return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [formData]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white rounded-xl border border-border/50 p-8">
      <h2 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h2>

      {submitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="font-semibold text-green-900">Your message is ready to send</p>
          </div>
          <p className="text-sm text-green-800 mb-4">
            Tap the button below to deliver it to our counsellor on WhatsApp. We usually reply the
            same working day.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Send on WhatsApp
          </a>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-foreground mb-2">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            autoComplete="name"
            className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter your name"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-foreground mb-2"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-foreground mb-2"
            >
              Phone *
            </label>
            <input
              id="contact-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              autoComplete="tel"
              className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="10 digit mobile number"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-course"
            className="block text-sm font-semibold text-foreground mb-2"
          >
            Course of Interest
          </label>
          <select
            id="contact-course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-white"
          >
            <option value="">Select a course</option>
            {courses.map((course) => (
              <option key={course.slug} value={course.shortName}>
                {course.shortName}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-foreground mb-2"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            placeholder="Tell us about your educational goals..."
          />
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
        >
          <Send className="w-5 h-5" />
          Send Message
        </button>
      </form>
    </div>
  );
}
