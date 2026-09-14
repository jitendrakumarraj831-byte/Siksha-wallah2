'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import { CONTACT, formatPhone } from '@/lib/site';
import { courses } from '@/lib/courses';

interface FormState {
  name: string;
  phone: string;
  email: string;
  course: string;
  qualification: string;
  city: string;
  message: string;
}

const emptyForm: FormState = {
  name: '',
  phone: '',
  email: '',
  course: '',
  qualification: '',
  city: '',
  message: '',
};

/**
 * Admission enquiry form. The site has no backend, so instead of pretending a
 * submission was stored, the completed enquiry is handed to the counsellor over
 * WhatsApp or a phone call.
 */
export function AdmissionForm({ defaultCourse = '' }: { defaultCourse?: string }) {
  const [form, setForm] = useState<FormState>({ ...emptyForm, course: defaultCourse });
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = useMemo(() => {
    const lines = [
      'Admission enquiry from the Siksha Wallah website',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : '',
      `Course: ${form.course}`,
      form.qualification ? `Qualification: ${form.qualification}` : '',
      form.city ? `City: ${form.city}` : '',
      form.message ? `Message: ${form.message}` : '',
    ].filter(Boolean);

    const number = CONTACT.phones[0].replace(/\D/g, '');
    return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [form]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8 bg-white rounded-xl border border-primary/30 text-center">
        <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-foreground mb-2">Almost done, {form.name || 'there'}</h2>
        <p className="text-muted-foreground mb-8">
          Send your details to our counsellor using either option below and we will get back to you
          with a college shortlist and the current admission dates.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Send on WhatsApp
          </a>
          <a
            href={`tel:${CONTACT.phones[0]}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors"
          >
            <Phone className="w-5 h-5" />
            Call {formatPhone(CONTACT.phones[0])}
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm({ ...emptyForm, course: defaultCourse });
            setSubmitted(false);
          }}
          className="mt-6 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 md:p-8 bg-white rounded-xl border border-border space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
            Full name <span className="text-primary">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:outline-none"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
            Mobile number <span className="text-primary">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            pattern="[0-9+\s-]{10,15}"
            value={form.phone}
            onChange={handleChange}
            autoComplete="tel"
            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:outline-none"
            placeholder="10 digit mobile number"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:outline-none"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-semibold text-foreground mb-2">
            City
          </label>
          <input
            id="city"
            name="city"
            type="text"
            value={form.city}
            onChange={handleChange}
            autoComplete="address-level2"
            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:outline-none"
            placeholder="Your city or district"
          />
        </div>

        <div>
          <label htmlFor="course" className="block text-sm font-semibold text-foreground mb-2">
            Course you are interested in <span className="text-primary">*</span>
          </label>
          <select
            id="course"
            name="course"
            required
            value={form.course}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:outline-none bg-white"
          >
            <option value="">Select a course</option>
            {courses.map((course) => (
              <option key={course.slug} value={course.shortName}>
                {course.shortName} - {course.name}
              </option>
            ))}
            <option value="Other">Other / Not decided yet</option>
          </select>
        </div>

        <div>
          <label htmlFor="qualification" className="block text-sm font-semibold text-foreground mb-2">
            Highest qualification
          </label>
          <select
            id="qualification"
            name="qualification"
            value={form.qualification}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:outline-none bg-white"
          >
            <option value="">Select qualification</option>
            <option value="Class 10">Class 10</option>
            <option value="Class 12">Class 12</option>
            <option value="Diploma">Diploma</option>
            <option value="Graduation">Graduation</option>
            <option value="Post Graduation">Post Graduation</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
          Anything else we should know?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:outline-none resize-y"
          placeholder="Your marks, preferred location, budget or any question you have"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
      >
        <Send className="w-5 h-5" />
        Submit Application
      </button>

      <p className="text-xs text-muted-foreground text-center">
        Applying is free. We never charge students for counselling or college shortlisting.
      </p>
    </form>
  );
}
