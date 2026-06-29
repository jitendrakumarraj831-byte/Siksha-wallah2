export function PartnerCollegesSection() {
  const colleges = [
    'Delhi University',
    'Jamia Millia Islamia',
    'Guru Gobind Singh IP University',
    'Banaras Hindu University',
    'Aligarh Muslim University',
    'University of Pune',
    'Anna University',
    'Osmania University',
    'MS University',
    'IIT Delhi Partner Colleges',
    'AIIMS Network',
    'CMO College Network',
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Our Partner Colleges
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            We have strong partnerships with leading educational institutions across India.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {colleges.map((college, index) => (
            <div
              key={index}
              className="p-4 bg-gradient-to-br from-primary/5 to-transparent rounded-lg border border-primary/20 hover:border-primary/40 transition-colors text-center"
            >
              <p className="font-semibold text-sm text-foreground">{college}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="grid md:grid-cols-3 gap-8 pt-8 border-t border-border">
          <div className="text-center">
            <p className="text-3xl font-bold text-primary mb-2">50+</p>
            <p className="text-muted-foreground">College Partners</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary mb-2">100%</p>
            <p className="text-muted-foreground">Verified Colleges</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary mb-2">95%</p>
            <p className="text-muted-foreground">Admission Success</p>
          </div>
        </div>
      </div>
    </section>
  );
}
