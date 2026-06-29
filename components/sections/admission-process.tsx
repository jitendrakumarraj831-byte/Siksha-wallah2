import { CheckCircle2 } from 'lucide-react';

export function AdmissionProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Initial Consultation',
      description: 'Meet with our counselors to discuss your educational goals and interests.',
    },
    {
      number: '02',
      title: 'Course Selection',
      description: 'Explore different courses that align with your skills and aspirations.',
    },
    {
      number: '03',
      title: 'College Matching',
      description: 'Get matched with top colleges based on your profile and preferences.',
    },
    {
      number: '04',
      title: 'Application Support',
      description: 'Receive guidance with application forms and documentation.',
    },
    {
      number: '05',
      title: 'Interview Prep',
      description: 'Get coached for college interviews and entrance exams.',
    },
    {
      number: '06',
      title: 'Admission Secured',
      description: 'Complete your admission with our ongoing support and mentoring.',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Admission Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Follow our proven 6-step process to secure admission in your desired course.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connecting Line */}
              {index < steps.length - 1 && index % 3 !== 2 && (
                <div className="hidden lg:block absolute top-1/4 -right-3 w-6 h-1 bg-primary/20"></div>
              )}

              <div className="p-6 bg-gradient-to-br from-primary/5 to-transparent rounded-xl border border-primary/20 hover:border-primary/40 transition-colors">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mt-2">{step.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                <CheckCircle2 className="w-5 h-5 text-primary mt-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-2">Ready to Start Your Journey?</h3>
          <p className="text-muted-foreground mb-6">
            Connect with our counselors today for a personalized consultation.
          </p>
          <button className="px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors">
            Schedule Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
