'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CONTACT } from '@/lib/site';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is the minimum qualification required?',
      answer: 'The minimum qualification depends on the course you choose. For B.Ed, you need 12th pass with any stream. For nursing and pharmacy, 12th pass with Science is required. Our counselors will help you find the right course based on your qualifications.',
    },
    {
      question: 'How long does the admission process take?',
      answer: 'Typically, the admission process takes 2-4 weeks from initial consultation to final enrollment. However, this can vary based on the college and course you choose. We ensure fast-track processing through our direct college partnerships.',
    },
    {
      question: 'Are there entrance exams required?',
      answer: 'Some courses require entrance exams while others have merit-based admission. Our counselors will guide you about the specific requirements for your chosen course and help you prepare for any required exams.',
    },
    {
      question: 'What courses do you provide guidance for?',
      answer: 'We provide guidance for 20+ courses including B.Ed, D.El.Ed, nursing, pharmacy, engineering, MBA, BCA, and many others. Visit our courses page to see the complete list.',
    },
    {
      question: 'What is your success rate?',
      answer: 'We have successfully guided over 500+ students to their dream courses. Our success rate depends on your dedication and involvement in the process, which we support at every step.',
    },
    {
      question: 'Do you provide after-admission support?',
      answer: 'Yes, we provide comprehensive after-admission support including exam preparation guidance, subject counseling, and career mentoring throughout your course duration.',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground text-balance">
            Find answers to common questions about our services and admission process.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-border overflow-hidden transition-all duration-300 hover:border-primary/50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-secondary/50 transition-colors"
              >
                <h3 className="font-semibold text-foreground pr-4">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-4 pt-2 border-t border-border bg-secondary/20">
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-12 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20 text-center">
          <h3 className="text-xl font-bold text-foreground mb-2">Still have questions?</h3>
          <p className="text-muted-foreground mb-4">
            Our counselors are ready to help. Reach out to us anytime.
          </p>
          <a
            href={`tel:${CONTACT.phones[0]}`}
            className="inline-block px-6 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
          >
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
