export interface CourseFaq {
  question: string;
  answer: string;
}

export interface Course {
  slug: string;
  /** Full academic name, used as the <h1> and in structured data. */
  name: string;
  /** Short label used in listings and navigation. */
  shortName: string;
  category: string;
  level: 'Diploma' | 'Certificate' | 'Undergraduate' | 'Postgraduate';
  duration: string;
  eligibility: string;
  admissionProcess: string;
  /** One-line summary, also used as the meta description. */
  description: string;
  /** Unique body copy so every course page carries its own content. */
  overview: string[];
  highlights: string[];
  subjects: string[];
  career: string[];
  faqs: CourseFaq[];
}

export const courses: Course[] = [
  {
    slug: 'bed',
    name: 'Bachelor of Education (B.Ed)',
    shortName: 'B.Ed',
    category: 'Teaching Courses',
    level: 'Undergraduate',
    duration: '2 Years',
    eligibility: 'Graduation in any stream with at least 50% marks (45% for reserved categories)',
    admissionProcess: 'State B.Ed entrance test (CET) or merit of the qualifying degree',
    description:
      'B.Ed is a two year professional teaching degree that qualifies graduates to teach at upper primary, secondary and senior secondary level in government and private schools.',
    overview: [
      'The Bachelor of Education programme prepares graduates for a career in school teaching. The syllabus combines educational psychology, pedagogy of two teaching subjects, assessment methods and inclusive education with supervised classroom practice.',
      'A recognised B.Ed degree is the minimum teaching qualification required for TET, CTET and most state teacher recruitment examinations, which is why it remains one of the most asked about courses at our counselling desk.',
    ],
    highlights: [
      'Two school internships with supervised teaching practice',
      'Pedagogy specialisation in two teaching subjects of your choice',
      'Foundation courses in educational psychology and child development',
      'Prepares you for CTET, TET and state teacher recruitment exams',
      'Recognised by NCTE approved institutions only',
    ],
    subjects: [
      'Childhood and Growing Up',
      'Learning and Teaching',
      'Knowledge and Curriculum',
      'Assessment for Learning',
      'Inclusive Education',
      'Pedagogy of School Subjects',
    ],
    career: [
      'Primary and secondary school teacher',
      'Subject teacher in CBSE, ICSE and state board schools',
      'Academic coordinator',
      'Content developer for education publishers',
      'Private tutor or coaching faculty',
    ],
    faqs: [
      {
        question: 'Is B.Ed compulsory to become a school teacher?',
        answer:
          'Yes. For upper primary and above, a B.Ed from an NCTE recognised institution is the standard requirement, and it is also a prerequisite for appearing in most teacher eligibility tests.',
      },
      {
        question: 'Can I do B.Ed after B.Com or B.Sc?',
        answer:
          'Yes. Graduates from any stream are eligible, and your pedagogy subjects are usually chosen from the subjects you studied at degree level.',
      },
      {
        question: 'How do we help with B.Ed admission?',
        answer:
          'We shortlist NCTE recognised colleges that match your marks and budget, explain the entrance and counselling schedule, and help you complete the application and document verification.',
      },
    ],
  },
  {
    slug: 'deled',
    name: 'Diploma in Elementary Education (D.El.Ed)',
    shortName: 'D.El.Ed',
    category: 'Teaching Courses',
    level: 'Diploma',
    duration: '2 Years',
    eligibility: '10+2 in any stream with at least 50% marks',
    admissionProcess: 'State level merit list or entrance examination',
    description:
      'D.El.Ed is a two year teacher training diploma taken after class 12 that qualifies candidates to teach at primary level (classes 1 to 5).',
    overview: [
      'The Diploma in Elementary Education focuses on how young children learn. It covers early literacy and numeracy, classroom management for mixed ability groups, and the pedagogy of primary level subjects.',
      'For students who want to start a teaching career straight after class 12 rather than waiting until after graduation, D.El.Ed is the shortest recognised route into primary school teaching.',
    ],
    highlights: [
      'Entry straight after class 12, no graduation required',
      'Primary level pedagogy for languages, mathematics and EVS',
      'School based internship in each year of the programme',
      'Qualifies you for CTET Paper 1 (classes 1 to 5)',
      'Widely accepted in state primary teacher recruitment',
    ],
    subjects: [
      'Childhood and Development of Children',
      'Education Society Curriculum and Learners',
      'Pedagogy of Environmental Studies',
      'Pedagogy of Mathematics',
      'Leadership and Change',
      'Work and Education',
    ],
    career: [
      'Primary school teacher (classes 1 to 5)',
      'Pre-primary and nursery teacher',
      'Teaching assistant',
      'Anganwadi and early childhood educator',
      'Foundation for a later B.Ed after graduation',
    ],
    faqs: [
      {
        question: 'What is the difference between D.El.Ed and B.Ed?',
        answer:
          'D.El.Ed is taken after class 12 and qualifies you to teach classes 1 to 5. B.Ed is taken after graduation and qualifies you to teach upper primary and above.',
      },
      {
        question: 'Can I do B.Ed after D.El.Ed?',
        answer:
          'Yes. Many students teach at primary level with a D.El.Ed, complete their graduation alongside, and then add a B.Ed to move to higher classes.',
      },
      {
        question: 'Is D.El.Ed valid for CTET?',
        answer:
          'A recognised D.El.Ed makes you eligible for CTET Paper 1, which covers classes 1 to 5.',
      },
    ],
  },
  {
    slug: 'ba-bed',
    name: 'BA B.Ed Integrated Course',
    shortName: 'BA B.Ed',
    category: 'Teaching Courses',
    level: 'Undergraduate',
    duration: '4 Years',
    eligibility: '10+2 with at least 50% marks',
    admissionProcess: 'Entrance test conducted by the university or state authority',
    description:
      'BA B.Ed is a four year integrated dual degree that combines an arts degree with teacher training, saving a year compared to doing BA and B.Ed separately.',
    overview: [
      'The integrated BA B.Ed programme was designed so that students who already know they want to teach can earn both their arts degree and their teaching qualification in four years instead of five.',
      'The first years concentrate on your arts subjects, while pedagogy, school internship and assessment courses build up across the later semesters so that you graduate ready to appear for teacher recruitment examinations.',
    ],
    highlights: [
      'Two degrees in four years instead of five',
      'Arts specialisation combined with teacher training',
      'Extended school internship spread over the programme',
      'Single admission process, no re-application after graduation',
      'Offered by NCTE recognised integrated teacher education institutes',
    ],
    subjects: [
      'Arts elective subjects (History, Political Science, Hindi, English and others)',
      'Childhood and Growing Up',
      'Learning and Teaching',
      'Assessment for Learning',
      'Pedagogy of School Subjects',
      'School Internship',
    ],
    career: [
      'Secondary and senior secondary school teacher',
      'Subject teacher in arts and languages',
      'Academic coordinator',
      'Eligible for CTET, TET and state teacher recruitment',
      'Pathway to MA and M.Ed for higher education roles',
    ],
    faqs: [
      {
        question: 'Is an integrated BA B.Ed treated the same as a separate BA and B.Ed?',
        answer:
          'Yes. When the institute is NCTE recognised, the integrated degree carries the same weight for teacher recruitment as taking the two degrees separately.',
      },
      {
        question: 'Can I leave after the BA part?',
        answer:
          'The programme is a single four year degree and is not designed to be exited midway, so you should join only if you are committed to teaching.',
      },
      {
        question: 'Which entrance exam is needed?',
        answer:
          'Most integrated colleges admit through a university or state level entrance test taken after class 12. We track these dates and help you apply on time.',
      },
    ],
  },
  {
    slug: 'anm',
    name: 'Auxiliary Nurse Midwifery (ANM)',
    shortName: 'ANM',
    category: 'Nursing & Healthcare',
    level: 'Diploma',
    duration: '2 Years',
    eligibility: '10+2 in any stream, science preferred, minimum age 17 years',
    admissionProcess: 'Merit of class 12 marks or state nursing entrance test',
    description:
      'ANM is a two year nursing diploma focused on community health, maternal care and midwifery, and is the quickest recognised entry into the nursing profession.',
    overview: [
      'The ANM programme trains health workers for primary and community health settings. Training covers antenatal and postnatal care, immunisation, first aid, nutrition and health education for rural and urban communities.',
      'ANM is registered with the state nursing council and remains in steady demand at primary health centres, sub centres and maternity homes.',
    ],
    highlights: [
      'Shortest recognised nursing qualification',
      'Strong focus on maternal and child health',
      'Community health and field posting experience',
      'Registration with the state nursing council on completion',
      'Can be upgraded later through GNM or B.Sc Nursing',
    ],
    subjects: [
      'Community Health Nursing',
      'Maternal and Child Health',
      'Midwifery',
      'Health Promotion and Nutrition',
      'Primary Health Care Nursing',
      'Child Health Nursing',
    ],
    career: [
      'Auxiliary nurse midwife at PHC and sub centre',
      'Community health worker',
      'Maternity home and nursing home staff',
      'Home care and elderly care nurse',
      'School health worker',
    ],
    faqs: [
      {
        question: 'Can male students apply for ANM?',
        answer:
          'ANM is a midwifery focused course and most councils admit female candidates only. Male candidates are usually advised to take GNM or B.Sc Nursing instead.',
      },
      {
        question: 'Is a science background compulsory for ANM?',
        answer:
          'Many states accept candidates from any stream at class 12, though a science background helps with the clinical subjects.',
      },
      {
        question: 'What should I check before joining an ANM college?',
        answer:
          'Always confirm that the institute is recognised by the Indian Nursing Council and the state nursing council. We verify this for every college we recommend.',
      },
    ],
  },
  {
    slug: 'gnm',
    name: 'General Nursing and Midwifery (GNM)',
    shortName: 'GNM',
    category: 'Nursing & Healthcare',
    level: 'Diploma',
    duration: '3 Years',
    eligibility: '10+2 with at least 40 to 50% marks, science stream preferred',
    admissionProcess: 'State nursing entrance examination or merit based counselling',
    description:
      'GNM is a three year diploma in general nursing and midwifery that trains students for hospital based patient care, ward management and midwifery practice.',
    overview: [
      'General Nursing and Midwifery gives broader clinical training than ANM. Students rotate through medical, surgical, paediatric, psychiatric and community postings in a teaching hospital alongside classroom instruction.',
      'The programme includes an internship period, after which graduates register with the state nursing council and can practise as staff nurses in hospitals across the country.',
    ],
    highlights: [
      'Extensive hospital based clinical rotations',
      'Midwifery and obstetric nursing training',
      'Internship year before registration',
      'Open to male and female candidates',
      'Recognised route to staff nurse posts in government hospitals',
    ],
    subjects: [
      'Medical Surgical Nursing',
      'Child Health Nursing',
      'Mental Health Nursing',
      'Midwifery and Gynaecology',
      'Community Health Nursing',
      'Nursing Foundations and Anatomy',
    ],
    career: [
      'Staff nurse in government and private hospitals',
      'ICU and emergency ward nurse',
      'Operation theatre assistant',
      'Community health nurse',
      'Nursing supervisor after experience',
    ],
    faqs: [
      {
        question: 'Is GNM better than B.Sc Nursing?',
        answer:
          'B.Sc Nursing is a degree and opens more supervisory, teaching and overseas pathways. GNM is shorter and starts clinical practice sooner. The right choice depends on your marks, budget and long term plan.',
      },
      {
        question: 'Can I do B.Sc Nursing after GNM?',
        answer:
          'Yes. Registered GNM nurses with work experience can join the two year Post Basic B.Sc Nursing programme.',
      },
      {
        question: 'Does GNM include an internship?',
        answer:
          'Yes, the programme includes a supervised internship before you become eligible for council registration.',
      },
    ],
  },
  {
    slug: 'bsc-nursing',
    name: 'Bachelor of Science in Nursing (B.Sc Nursing)',
    shortName: 'B.Sc Nursing',
    category: 'Nursing & Healthcare',
    level: 'Undergraduate',
    duration: '4 Years',
    eligibility: '10+2 with Physics, Chemistry and Biology and English, usually 45 to 50% marks',
    admissionProcess: 'NEET or state and institutional nursing entrance examinations',
    description:
      'B.Sc Nursing is a four year professional degree covering clinical nursing, community health and nursing research, and is the standard degree qualification for a nursing career.',
    overview: [
      'The B.Sc Nursing degree combines biosciences, nursing theory and supervised clinical practice across medical, surgical, paediatric, obstetric, psychiatric and community postings.',
      'Because it is a degree rather than a diploma, B.Sc Nursing opens supervisory posts, military and government nursing services, teaching roles after M.Sc Nursing, and the qualification pathways used by nurses who want to work abroad.',
    ],
    highlights: [
      'Degree level qualification recognised across India',
      'Four years of structured clinical postings',
      'Eligibility for military and government nursing services',
      'Pathway to M.Sc Nursing and nurse educator roles',
      'Preferred qualification for overseas licensing examinations',
    ],
    subjects: [
      'Anatomy and Physiology',
      'Medical Surgical Nursing',
      'Obstetric and Gynaecological Nursing',
      'Child Health Nursing',
      'Mental Health Nursing',
      'Nursing Research and Statistics',
    ],
    career: [
      'Staff nurse and clinical nurse specialist',
      'ICU, dialysis and critical care nurse',
      'Nursing officer in government hospitals',
      'Military nursing service',
      'Nurse educator after M.Sc Nursing',
    ],
    faqs: [
      {
        question: 'Is NEET required for B.Sc Nursing?',
        answer:
          'Several states and central institutions now admit B.Sc Nursing candidates through NEET, while others hold their own entrance test. We confirm the current requirement for each college before you apply.',
      },
      {
        question: 'Can I study B.Sc Nursing without Biology?',
        answer:
          'No. Physics, Chemistry and Biology at class 12 are mandatory for this programme.',
      },
      {
        question: 'What is the scope after B.Sc Nursing?',
        answer:
          'Graduates work as staff nurses and nursing officers, and can move into critical care specialisation, administration, teaching or overseas practice after further qualification.',
      },
    ],
  },
  {
    slug: 'bams',
    name: 'Bachelor of Ayurvedic Medicine and Surgery (BAMS)',
    shortName: 'BAMS',
    category: 'Nursing & Healthcare',
    level: 'Undergraduate',
    duration: '5.5 Years including internship',
    eligibility: '10+2 with Physics, Chemistry and Biology, qualified in NEET UG',
    admissionProcess: 'NEET UG score followed by AYUSH counselling',
    description:
      'BAMS is a five and a half year medical degree in Ayurveda, combining classical Ayurvedic texts with modern anatomy, physiology and clinical practice, followed by a one year internship.',
    overview: [
      'BAMS students study the classical Ayurvedic system alongside modern medical sciences. The curriculum covers Sanskrit and Ayurvedic literature, dravyaguna (pharmacology), panchakarma, surgery and clinical medicine.',
      'The final year is a compulsory rotating internship. On completion and registration, BAMS graduates practise as Ayurvedic physicians and are recognised medical practitioners within the AYUSH system.',
    ],
    highlights: [
      'Recognised medical degree under the AYUSH system',
      'Classical Ayurveda taught alongside modern medical sciences',
      'Compulsory one year rotating clinical internship',
      'Admission strictly through NEET UG and AYUSH counselling',
      'Leads to registration as an Ayurvedic practitioner',
    ],
    subjects: [
      'Padartha Vigyan and Ayurveda Itihas',
      'Rachana Sharir (Anatomy) and Kriya Sharir (Physiology)',
      'Dravyaguna Vigyan',
      'Kayachikitsa (General Medicine)',
      'Shalya Tantra (Surgery)',
      'Panchakarma',
    ],
    career: [
      'Ayurvedic physician in own or hospital practice',
      'Medical officer in AYUSH hospitals and dispensaries',
      'Panchakarma and wellness centre consultant',
      'Ayurvedic pharmaceutical research and formulation',
      'Teaching after MD in Ayurveda',
    ],
    faqs: [
      {
        question: 'Is NEET compulsory for BAMS admission?',
        answer:
          'Yes. BAMS admission in India is done only through NEET UG followed by AYUSH counselling. Be cautious of any college promising admission without NEET.',
      },
      {
        question: 'How long is the BAMS course in total?',
        answer:
          'Four and a half years of academic study plus a compulsory one year rotating internship, five and a half years in all.',
      },
      {
        question: 'Can BAMS doctors prescribe medicine?',
        answer:
          'Registered BAMS practitioners prescribe within the Ayurvedic system, and the exact scope of practice is governed by state and national regulations.',
      },
    ],
  },
  {
    slug: 'bds',
    name: 'Bachelor of Dental Surgery (BDS)',
    shortName: 'BDS',
    category: 'Nursing & Healthcare',
    level: 'Undergraduate',
    duration: '5 Years including internship',
    eligibility: '10+2 with Physics, Chemistry and Biology, qualified in NEET UG',
    admissionProcess: 'NEET UG score followed by state or all India dental counselling',
    description:
      'BDS is the recognised dental degree in India, covering oral anatomy, dental materials, oral surgery, orthodontics and clinical dentistry with a compulsory rotating internship.',
    overview: [
      'The BDS programme builds from basic medical sciences in the early years to full clinical dentistry in the later years, with students treating patients under supervision in the college dental hospital.',
      'A compulsory one year rotating internship follows the academic years. After registering with the state dental council, graduates can practise as dental surgeons or pursue MDS specialisation.',
    ],
    highlights: [
      'Only recognised route to practise dentistry in India',
      'Extensive chairside clinical training with real patients',
      'Compulsory one year rotating internship',
      'Admission only through NEET UG counselling',
      'Leads to MDS specialisation in nine dental branches',
    ],
    subjects: [
      'Oral Anatomy and Dental Histology',
      'Dental Materials',
      'Oral Pathology and Microbiology',
      'Conservative Dentistry and Endodontics',
      'Oral and Maxillofacial Surgery',
      'Orthodontics and Prosthodontics',
    ],
    career: [
      'Dental surgeon in private clinic',
      'Dental officer in hospitals and health services',
      'Specialist after MDS in orthodontics, endodontics and other branches',
      'Dental public health and community programmes',
      'Academic and research roles in dental colleges',
    ],
    faqs: [
      {
        question: 'Is BDS admission possible without NEET?',
        answer:
          'No. NEET UG is mandatory for BDS admission in every dental college in India, government or private.',
      },
      {
        question: 'What is the difference between BDS and MBBS?',
        answer:
          'MBBS trains general medical doctors across all body systems, while BDS is a specialised degree in oral and dental health.',
      },
      {
        question: 'Can I practise immediately after BDS?',
        answer:
          'After completing the internship and registering with the state dental council you can practise as a dental surgeon.',
      },
    ],
  },
  {
    slug: 'bmlt',
    name: 'Bachelor of Medical Laboratory Technology (BMLT)',
    shortName: 'BMLT',
    category: 'Paramedical Courses',
    level: 'Undergraduate',
    duration: '3 Years plus internship',
    eligibility: '10+2 with Physics, Chemistry and Biology, usually 45 to 50% marks',
    admissionProcess: 'Merit of class 12 marks or university level entrance test',
    description:
      'BMLT is a three year paramedical degree that trains laboratory technologists to perform and interpret the pathology, microbiology and biochemistry tests that clinical diagnosis depends on.',
    overview: [
      'Medical laboratory technologists run the diagnostic tests behind almost every clinical decision. The BMLT curriculum covers clinical biochemistry, haematology, histopathology, microbiology, blood banking and laboratory quality control.',
      'Training is heavily practical, with hospital laboratory postings and an internship, so graduates are ready to handle analysers, sample processing and reporting protocols from day one.',
    ],
    highlights: [
      'Hands on training on modern diagnostic equipment',
      'Hospital laboratory posting and internship',
      'Steady demand from hospitals, labs and diagnostic chains',
      'Degree level paramedical qualification',
      'Pathway to M.Sc MLT and laboratory management roles',
    ],
    subjects: [
      'Clinical Biochemistry',
      'Haematology and Blood Banking',
      'Clinical Microbiology',
      'Histopathology and Cytology',
      'Immunology and Serology',
      'Laboratory Management and Quality Control',
    ],
    career: [
      'Medical laboratory technologist',
      'Pathology and diagnostic laboratory technician',
      'Blood bank technologist',
      'Research laboratory assistant',
      'Laboratory supervisor after experience',
    ],
    faqs: [
      {
        question: 'What is the difference between BMLT and DMLT?',
        answer:
          'DMLT is a two year diploma, while BMLT is a three year degree with deeper theory and wider promotion prospects in hospital laboratories.',
      },
      {
        question: 'Is Biology compulsory for BMLT?',
        answer:
          'Most colleges require Physics, Chemistry and Biology at class 12, since the course is built on medical science fundamentals.',
      },
      {
        question: 'Where do BMLT graduates work?',
        answer:
          'Hospital laboratories, diagnostic chains, blood banks, research institutes and public health laboratories all recruit BMLT graduates.',
      },
    ],
  },
  {
    slug: 'bmlt-para',
    name: 'BMLT Paramedical Programme',
    shortName: 'BMLT (Paramedical)',
    category: 'Paramedical Courses',
    level: 'Undergraduate',
    duration: '3 Years plus internship',
    eligibility: '10+2 with science subjects, usually 45% marks',
    admissionProcess: 'Merit based admission through the paramedical council or university',
    description:
      'The BMLT paramedical track combines medical laboratory technology with broader allied health training in emergency care, patient handling and hospital procedure.',
    overview: [
      'This paramedical variant of BMLT keeps the full laboratory technology syllabus and adds allied health modules, so graduates can support clinical teams as well as run diagnostic tests.',
      'It suits students who want a laboratory career but also want the flexibility to move into wider allied health roles in hospitals, diagnostic centres and health programmes.',
    ],
    highlights: [
      'Laboratory technology combined with allied health training',
      'Emergency and patient care modules alongside diagnostics',
      'Hospital internship across laboratory and ward settings',
      'Broader role options than a pure laboratory diploma',
      'Recognised paramedical qualification for hospital recruitment',
    ],
    subjects: [
      'Clinical Pathology and Biochemistry',
      'Haematology and Blood Banking',
      'Microbiology and Infection Control',
      'Basic Emergency and Patient Care',
      'Hospital Procedures and Records',
      'Laboratory Safety and Quality Control',
    ],
    career: [
      'Paramedical laboratory technologist',
      'Diagnostic centre technician',
      'Hospital allied health staff',
      'Blood bank and sample collection in charge',
      'Health programme field technician',
    ],
    faqs: [
      {
        question: 'How is this different from the regular BMLT?',
        answer:
          'The core laboratory syllabus is the same. This track adds allied health and patient care modules, which widens the hospital roles open to you.',
      },
      {
        question: 'Does it include an internship?',
        answer:
          'Yes. A supervised hospital internship is part of the programme and covers both laboratory and ward postings.',
      },
      {
        question: 'Which colleges offer this programme?',
        answer:
          'Availability varies by university and paramedical council. Our counsellors confirm current approval status before recommending any college.',
      },
    ],
  },
  {
    slug: 'd-pharmacy',
    name: 'Diploma in Pharmacy (D.Pharm)',
    shortName: 'D.Pharmacy',
    category: 'Pharmacy',
    level: 'Diploma',
    duration: '2 Years plus 500 hours practical training',
    eligibility: '10+2 with Physics, Chemistry and Biology or Mathematics',
    admissionProcess: 'Merit of class 12 marks or state entrance test',
    description:
      'D.Pharm is a two year pharmacy diploma approved by the Pharmacy Council of India and is the minimum qualification required to register as a pharmacist and run a medical store.',
    overview: [
      'The Diploma in Pharmacy covers pharmaceutics, pharmacology, pharmacognosy, drug store management and hospital pharmacy practice, followed by 500 hours of practical training in a pharmacy.',
      'On registration with the state pharmacy council, D.Pharm holders can work as registered pharmacists in hospitals and retail pharmacies, or open their own licensed medical store.',
    ],
    highlights: [
      'PCI approved qualification for pharmacist registration',
      '500 hours of compulsory practical training',
      'Qualifies you to hold a retail drug licence',
      'Shortest route into the pharmacy profession',
      'Lateral entry available into the second year of B.Pharm',
    ],
    subjects: [
      'Pharmaceutics',
      'Pharmaceutical Chemistry',
      'Pharmacognosy',
      'Human Anatomy and Physiology',
      'Hospital and Clinical Pharmacy',
      'Pharmacy Law and Ethics',
    ],
    career: [
      'Registered pharmacist in hospital or retail',
      'Own medical store with drug licence',
      'Pharmacy assistant in nursing homes',
      'Medical representative',
      'Pharmaceutical production and packaging assistant',
    ],
    faqs: [
      {
        question: 'Can I open a medical store after D.Pharm?',
        answer:
          'Yes. After registering with the state pharmacy council you become eligible to apply for a retail drug licence in your own name.',
      },
      {
        question: 'Can I join B.Pharm after D.Pharm?',
        answer:
          'Yes. D.Pharm holders are usually eligible for lateral entry into the second year of B.Pharm.',
      },
      {
        question: 'Is PCI approval important?',
        answer:
          'It is essential. Only a PCI approved D.Pharm allows pharmacist registration, so we verify approval for every college we suggest.',
      },
    ],
  },
  {
    slug: 'b-pharmacy',
    name: 'Bachelor of Pharmacy (B.Pharm)',
    shortName: 'B.Pharmacy',
    category: 'Pharmacy',
    level: 'Undergraduate',
    duration: '4 Years',
    eligibility: '10+2 with Physics, Chemistry and Biology or Mathematics, usually 45 to 50% marks',
    admissionProcess: 'State or national pharmacy entrance test, or merit based counselling',
    description:
      'B.Pharm is a four year pharmacy degree covering drug formulation, pharmacology, quality control and clinical pharmacy, leading to careers in industry, hospitals and regulatory affairs.',
    overview: [
      'The Bachelor of Pharmacy degree goes well beyond dispensing. Students study how drugs are designed, formulated, manufactured, tested and regulated, with laboratory work in every semester.',
      'B.Pharm graduates are recruited by pharmaceutical manufacturers for production and quality control, by hospitals for clinical pharmacy, and by regulatory and drug safety teams. It also opens M.Pharm and Pharm.D pathways.',
    ],
    highlights: [
      'PCI approved degree with industry oriented curriculum',
      'Laboratory training in formulation and quality control',
      'Industrial training and project work',
      'Opens pharmaceutical industry roles beyond retail pharmacy',
      'Pathway to M.Pharm, Pharm.D and MBA in pharmaceutical management',
    ],
    subjects: [
      'Pharmaceutics and Pharmaceutical Technology',
      'Pharmaceutical Organic and Inorganic Chemistry',
      'Pharmacology and Toxicology',
      'Pharmaceutical Analysis and Quality Assurance',
      'Pharmacognosy and Phytochemistry',
      'Pharmaceutical Jurisprudence',
    ],
    career: [
      'Production and quality control officer in pharmaceutical industry',
      'Clinical and hospital pharmacist',
      'Drug regulatory and quality assurance associate',
      'Medical writer and pharmacovigilance associate',
      'Pharmaceutical sales and marketing',
    ],
    faqs: [
      {
        question: 'Which is better, B.Pharm or D.Pharm?',
        answer:
          'D.Pharm is quicker and aimed at pharmacy practice and retail. B.Pharm is a degree that also opens manufacturing, quality control and regulatory careers.',
      },
      {
        question: 'Is Biology compulsory for B.Pharm?',
        answer:
          'No. Most colleges accept either Biology or Mathematics along with Physics and Chemistry at class 12.',
      },
      {
        question: 'What can I study after B.Pharm?',
        answer:
          'M.Pharm, Pharm.D post baccalaureate, MBA in pharmaceutical management and regulatory affairs courses are the usual next steps.',
      },
    ],
  },
  {
    slug: 'bca',
    name: 'Bachelor of Computer Applications (BCA)',
    shortName: 'BCA',
    category: 'Computer & Technology',
    level: 'Undergraduate',
    duration: '3 Years',
    eligibility: '10+2 in any stream, Mathematics or Computer Science preferred',
    admissionProcess: 'Merit of class 12 marks or university entrance test',
    description:
      'BCA is a three year computer applications degree covering programming, databases, web development and software engineering, and is the most accessible route into an IT career after class 12.',
    overview: [
      'The BCA curriculum builds programming ability from the ground up, starting with C and data structures and moving through object oriented programming, databases, web technologies and software engineering.',
      'Because it is open to students from any stream, BCA is often the practical alternative to B.Tech for students who want a software career without an engineering entrance examination. Most programmes finish with a major project or internship.',
    ],
    highlights: [
      'Open to students from any class 12 stream',
      'Programming and project work in every year',
      'Web, mobile and database development skills',
      'Final year industry project or internship',
      'Direct pathway to MCA and software roles',
    ],
    subjects: [
      'Programming in C and C++',
      'Data Structures and Algorithms',
      'Database Management Systems',
      'Web Technologies',
      'Operating Systems and Networking',
      'Software Engineering',
    ],
    career: [
      'Software developer and programmer',
      'Web and mobile application developer',
      'Database and system administrator',
      'Quality assurance and testing engineer',
      'IT support and technical consultant',
    ],
    faqs: [
      {
        question: 'Can I do BCA without Mathematics in class 12?',
        answer:
          'Many universities accept students from any stream, though some require Mathematics. We check the exact rule for each college on your shortlist.',
      },
      {
        question: 'Is BCA enough to get a software job?',
        answer:
          'Yes, provided you build real projects and practical coding skill alongside the degree. Many students add an MCA later for senior roles.',
      },
      {
        question: 'BCA or B.Tech in computer science?',
        answer:
          'B.Tech is a four year engineering degree with heavier mathematics and core engineering. BCA is shorter, application focused and easier to enter. Both lead to software careers.',
      },
    ],
  },
  {
    slug: 'mca',
    name: 'Master of Computer Applications (MCA)',
    shortName: 'MCA',
    category: 'Computer & Technology',
    level: 'Postgraduate',
    duration: '2 Years',
    eligibility: 'BCA, B.Sc, B.Com or equivalent degree with Mathematics at class 12 or degree level',
    admissionProcess: 'NIMCET or state and university level entrance examinations',
    description:
      'MCA is a two year postgraduate computer applications degree that deepens software engineering, systems and advanced programming skills for senior technology roles.',
    overview: [
      'The MCA programme takes graduates with a computing or science background and builds advanced capability in algorithms, systems design, cloud computing, machine learning and enterprise application development.',
      'A substantial final semester project, usually done with an industry partner, is the core of the degree and is what recruiters look at most closely.',
    ],
    highlights: [
      'Postgraduate qualification for senior software roles',
      'Advanced algorithms, systems and architecture coursework',
      'Electives in cloud, data science and mobile computing',
      'Industry linked final semester project',
      'Eligibility for teaching and research careers',
    ],
    subjects: [
      'Advanced Data Structures and Algorithms',
      'Object Oriented Software Engineering',
      'Computer Networks and Security',
      'Cloud and Distributed Computing',
      'Machine Learning Fundamentals',
      'Major Project',
    ],
    career: [
      'Software engineer and senior developer',
      'System and solution architect',
      'Data engineer and analyst',
      'Project manager in IT',
      'Lecturer in computer applications',
    ],
    faqs: [
      {
        question: 'Is Mathematics required for MCA?',
        answer:
          'Most universities require Mathematics either at class 12 or as a degree level subject. Some run a bridge course for candidates who lack it.',
      },
      {
        question: 'Is MCA worth doing after BCA?',
        answer:
          'It helps if you want senior technical roles, teaching posts or government IT jobs where a postgraduate degree is specified.',
      },
      {
        question: 'How long is MCA now?',
        answer:
          'Most universities now run MCA as a two year programme after any eligible bachelor degree.',
      },
    ],
  },
  {
    slug: 'polytechnic',
    name: 'Polytechnic Diploma in Engineering',
    shortName: 'Polytechnic',
    category: 'Computer & Technology',
    level: 'Diploma',
    duration: '3 Years',
    eligibility: 'Class 10 pass with Mathematics and Science',
    admissionProcess: 'State polytechnic entrance examination or merit of class 10 marks',
    description:
      'A polytechnic diploma is a three year engineering qualification taken after class 10 that trains technicians in civil, mechanical, electrical, electronics or computer engineering.',
    overview: [
      'Polytechnic diplomas are practical engineering programmes. Workshop practice, drawing, surveying and laboratory work occupy a large share of the timetable, so students graduate able to work on site or on the shop floor.',
      'Diploma holders can take a job directly as a junior engineer or technician, or use lateral entry to join the second year of a B.Tech degree, which is why many students treat it as a shorter and cheaper route into engineering.',
    ],
    highlights: [
      'Entry straight after class 10',
      'Strong workshop and practical component',
      'Branches in civil, mechanical, electrical, electronics and computer engineering',
      'Lateral entry into the second year of B.Tech',
      'Junior engineer posts in government and private sector',
    ],
    subjects: [
      'Engineering Mathematics',
      'Engineering Drawing and Graphics',
      'Workshop Practice',
      'Branch core subjects (civil, mechanical, electrical, electronics or computer)',
      'Estimating and Costing',
      'Industrial Training',
    ],
    career: [
      'Junior engineer and site supervisor',
      'Technician in manufacturing and maintenance',
      'Draughtsman and CAD technician',
      'Government technical posts through diploma level recruitment',
      'Lateral entry into B.Tech for a full engineering degree',
    ],
    faqs: [
      {
        question: 'Can I join B.Tech after polytechnic?',
        answer:
          'Yes. Diploma holders are eligible for lateral entry directly into the second year of B.Tech through state lateral entry examinations.',
      },
      {
        question: 'Which polytechnic branch should I choose?',
        answer:
          'Pick according to the work you want to do. Civil and mechanical suit site and plant work, electrical and electronics suit power and equipment, computer suits software and IT support.',
      },
      {
        question: 'Is polytechnic done after class 10 or 12?',
        answer:
          'The standard three year diploma is taken after class 10. Class 12 students can join through lateral entry into the second year in many states.',
      },
    ],
  },
  {
    slug: 'iti',
    name: 'Industrial Training Institute (ITI) Trade Certificate',
    shortName: 'ITI',
    category: 'Computer & Technology',
    level: 'Certificate',
    duration: '1 to 2 Years depending on trade',
    eligibility: 'Class 8 or class 10 pass depending on the trade',
    admissionProcess: 'State ITI merit list or online counselling',
    description:
      'ITI courses are short, trade focused vocational programmes in fitter, electrician, welder, mechanic, COPA and other trades that lead quickly to skilled employment or apprenticeship.',
    overview: [
      'ITI training is built around a single trade. Most of the timetable is workshop practice on the actual tools and machines used in industry, with supporting theory in workshop calculation, science and engineering drawing.',
      'National Trade Certificate holders are recruited by manufacturing units, railways, power utilities and construction firms, and can join the national apprenticeship scheme for paid on the job training.',
    ],
    highlights: [
      'Shortest route to a skilled trade qualification',
      'Mostly hands on workshop training',
      'National Trade Certificate recognised across India',
      'Apprenticeship opportunities with industry stipend',
      'Low fees compared with degree programmes',
    ],
    subjects: [
      'Trade Theory',
      'Trade Practical and Workshop',
      'Workshop Calculation and Science',
      'Engineering Drawing',
      'Employability Skills',
      'Safety and Industrial Practice',
    ],
    career: [
      'Skilled technician in the chosen trade',
      'Apprentice in public sector and private industry',
      'Railway, power and defence technical recruitment',
      'Self employment as electrician, welder or mechanic',
      'Diploma through lateral entry in some states',
    ],
    faqs: [
      {
        question: 'Which ITI trade has the best scope?',
        answer:
          'Electrician, fitter, welder and COPA continue to see steady demand. The best choice depends on the industries hiring in your region.',
      },
      {
        question: 'Can I study further after ITI?',
        answer:
          'Yes. Many states allow ITI holders lateral entry into diploma programmes, and you can also complete class 12 through open schooling.',
      },
      {
        question: 'How long does an ITI course take?',
        answer:
          'Depending on the trade, one or two years, followed in many cases by an apprenticeship.',
      },
    ],
  },
  {
    slug: 'mba',
    name: 'Master of Business Administration (MBA)',
    shortName: 'MBA',
    category: 'Management',
    level: 'Postgraduate',
    duration: '2 Years',
    eligibility: "Bachelor's degree in any discipline with at least 50% marks",
    admissionProcess: 'CAT, MAT, XAT, CMAT or state level management entrance examinations',
    description:
      'MBA is a two year postgraduate management degree covering finance, marketing, human resources, operations and strategy, with specialisation in the second year.',
    overview: [
      'The first year of an MBA covers the management core: accounting, economics, marketing, organisational behaviour, operations and business statistics. The second year is built around your chosen specialisation and electives.',
      'Case studies, a summer internship and a live project are the parts of the programme that employers weigh most heavily, so choosing a college with genuine corporate connections matters more than rankings alone.',
    ],
    highlights: [
      'Specialisation in finance, marketing, HR, operations or analytics',
      'Summer internship with a corporate partner',
      'Case study and live project based learning',
      'Structured placement and interview preparation',
      'Recognised qualification for managerial promotion',
    ],
    subjects: [
      'Financial and Management Accounting',
      'Marketing Management',
      'Human Resource Management',
      'Operations and Supply Chain Management',
      'Business Statistics and Analytics',
      'Strategic Management',
    ],
    career: [
      'Business and operations manager',
      'Marketing and brand executive',
      'Financial analyst and banking professional',
      'HR generalist and talent acquisition',
      'Management consultant and entrepreneur',
    ],
    faqs: [
      {
        question: 'Do I need work experience for an MBA?',
        answer:
          'Not for most Indian MBA programmes, which admit fresh graduates. Work experience helps in interviews and in executive MBA programmes.',
      },
      {
        question: 'Which MBA specialisation should I choose?',
        answer:
          'Choose on the basis of the work you enjoy and the roles hiring in your target industry, not only on reported salaries. Our counsellors work through this with you.',
      },
      {
        question: 'Is an entrance exam always required?',
        answer:
          'Most good colleges accept CAT, MAT, XAT or CMAT scores, while some state and private universities admit on their own test or on merit.',
      },
    ],
  },
  {
    slug: 'bba',
    name: 'Bachelor of Business Administration (BBA)',
    shortName: 'BBA',
    category: 'Management',
    level: 'Undergraduate',
    duration: '3 Years',
    eligibility: '10+2 in any stream with at least 45 to 50% marks',
    admissionProcess: 'Merit of class 12 marks or university entrance test',
    description:
      'BBA is a three year undergraduate management degree that introduces business fundamentals early and prepares students for entry level corporate roles or an MBA.',
    overview: [
      'BBA gives students management grounding straight after class 12 rather than waiting until postgraduate level. The syllabus covers accounting, business law, marketing, human resources and entrepreneurship.',
      'Most programmes include internships and industry visits. Students who intend to do an MBA later find the BBA background makes the postgraduate core far easier to follow.',
    ],
    highlights: [
      'Management fundamentals from the first year',
      'Internship and industry exposure during the degree',
      'Communication and presentation skill development',
      'Strong foundation for MBA entrance preparation',
      'Open to students from all class 12 streams',
    ],
    subjects: [
      'Principles of Management',
      'Financial Accounting',
      'Business Economics',
      'Marketing Management',
      'Organisational Behaviour',
      'Entrepreneurship Development',
    ],
    career: [
      'Management trainee',
      'Sales and business development executive',
      'Human resource executive',
      'Operations and logistics coordinator',
      'Family business and entrepreneurship',
    ],
    faqs: [
      {
        question: 'Is BBA useful without an MBA?',
        answer:
          'Yes, for entry level corporate roles and for running a family business, though many students do add an MBA to move into management positions faster.',
      },
      {
        question: 'Can commerce and arts students both take BBA?',
        answer:
          'Yes. BBA is open to students from all streams, and the accounting basics are taught from the beginning.',
      },
      {
        question: 'BBA or B.Com?',
        answer:
          'B.Com is stronger on accounting, taxation and finance. BBA is broader across management functions. Choose according to whether you want a specialist finance or a general management path.',
      },
    ],
  },
  {
    slug: 'ba',
    name: 'Bachelor of Arts (BA)',
    shortName: 'BA',
    category: 'Arts & Commerce',
    level: 'Undergraduate',
    duration: '3 Years',
    eligibility: '10+2 in any stream',
    admissionProcess: 'Merit of class 12 marks or university entrance test',
    description:
      'BA is a three year undergraduate arts degree with subject choices across history, political science, economics, languages, sociology and psychology.',
    overview: [
      'The Bachelor of Arts remains the most flexible undergraduate degree in India. You choose a combination of humanities and social science subjects and can specialise through an honours programme.',
      'BA is also the degree most civil services aspirants choose, since subjects such as history, political science, geography and sociology overlap directly with the UPSC and state PSC syllabus.',
    ],
    highlights: [
      'Wide choice of subject combinations',
      'Honours specialisation available in most universities',
      'Overlaps directly with civil services syllabus',
      'Develops writing, analysis and communication ability',
      'Pathway to MA, B.Ed, LLB and management programmes',
    ],
    subjects: [
      'History',
      'Political Science',
      'Economics',
      'Sociology',
      'Psychology',
      'English and Regional Languages',
    ],
    career: [
      'Civil services and state administrative services',
      'Teaching after B.Ed',
      'Journalism, content writing and media',
      'Social work and NGO sector',
      'Banking, railways and staff selection recruitment',
    ],
    faqs: [
      {
        question: 'Which BA subject combination is best?',
        answer:
          'For competitive examinations, history, political science and geography work well. For higher studies and research, choose the subject you genuinely enjoy reading.',
      },
      {
        question: 'Can I become a teacher with a BA?',
        answer:
          'Yes, by adding a B.Ed after graduation, or by taking an integrated BA B.Ed programme straight after class 12.',
      },
      {
        question: 'Is BA useful for government jobs?',
        answer:
          'Very much so. Most graduate level government recruitment accepts a degree in any discipline, and BA subjects overlap with the general studies syllabus.',
      },
    ],
  },
  {
    slug: 'b-com',
    name: 'Bachelor of Commerce (B.Com)',
    shortName: 'B.Com',
    category: 'Arts & Commerce',
    level: 'Undergraduate',
    duration: '3 Years',
    eligibility: '10+2, commerce stream preferred',
    admissionProcess: 'Merit of class 12 marks or university entrance test',
    description:
      'B.Com is a three year commerce degree covering accounting, taxation, business law, auditing and finance, and is the standard base for CA, CS and banking careers.',
    overview: [
      'The Bachelor of Commerce gives you the accounting and financial reporting grounding that professional courses assume you already have. Taxation, auditing, corporate law and cost accounting form the core.',
      'Most students combine B.Com with a professional qualification such as CA, CS or CMA, since the syllabus overlap makes studying for both at the same time practical.',
    ],
    highlights: [
      'Strong accounting and taxation foundation',
      'Syllabus overlap with CA, CS and CMA',
      'Honours and specialisation streams available',
      'Computerised accounting and Tally training in many colleges',
      'Widely accepted for banking and finance recruitment',
    ],
    subjects: [
      'Financial Accounting',
      'Corporate Accounting',
      'Cost and Management Accounting',
      'Income Tax and GST',
      'Business Law',
      'Auditing',
    ],
    career: [
      'Accountant and audit assistant',
      'Tax and GST practitioner',
      'Banking and financial services',
      'CA, CS or CMA after professional examinations',
      'Finance executive in corporate roles',
    ],
    faqs: [
      {
        question: 'Can a non commerce student take B.Com?',
        answer:
          'Many universities allow it, though commerce students find the first year accounting easier. Check the individual college rule before applying.',
      },
      {
        question: 'Should I do B.Com along with CA?',
        answer:
          'It is a common and workable combination because the subjects overlap, but it needs disciplined time management.',
      },
      {
        question: 'What is B.Com Honours?',
        answer:
          'An honours programme goes deeper into commerce subjects with fewer general electives, and is preferred for postgraduate admission.',
      },
    ],
  },
  {
    slug: 'ma',
    name: 'Master of Arts (MA)',
    shortName: 'MA',
    category: 'Arts & Commerce',
    level: 'Postgraduate',
    duration: '2 Years',
    eligibility: 'Bachelor degree, usually in a related subject',
    admissionProcess: 'University entrance examination or merit of graduation marks',
    description:
      'MA is a two year postgraduate arts degree that specialises in a single subject and is the standard qualification for teaching, research and UGC NET eligibility.',
    overview: [
      'The Master of Arts takes one subject from your degree and studies it in depth, with dissertation or research methodology components in most universities.',
      'An MA is required for UGC NET, for college lecturer posts and for PhD admission, and is also valued in policy, research and publishing work.',
    ],
    highlights: [
      'In depth specialisation in a single subject',
      'Research methodology and dissertation component',
      'Required qualification for UGC NET and PhD',
      'Strengthens civil services optional subject preparation',
      'Available in regular and distance mode',
    ],
    subjects: [
      'Core papers of the chosen specialisation',
      'Research Methodology',
      'Elective and optional papers',
      'Dissertation or Project',
      'Seminar and Viva Voce',
      'Contemporary Issues in the discipline',
    ],
    career: [
      'College lecturer after NET or PhD',
      'School teacher for senior classes with B.Ed',
      'Researcher and policy analyst',
      'Editor, translator and content specialist',
      'Civil services with a strong optional subject',
    ],
    faqs: [
      {
        question: 'Can I do MA in a different subject from my BA?',
        answer:
          'Some universities allow it for related subjects, while others insist on the same subject at degree level. It varies, so check before applying.',
      },
      {
        question: 'Is MA needed for UGC NET?',
        answer:
          'Yes. A postgraduate degree with the required minimum marks is the basic eligibility for UGC NET.',
      },
      {
        question: 'Is a distance MA valid?',
        answer:
          'Yes, when the university is UGC recognised and the programme is approved for distance mode.',
      },
    ],
  },
  {
    slug: 'm-com',
    name: 'Master of Commerce (M.Com)',
    shortName: 'M.Com',
    category: 'Arts & Commerce',
    level: 'Postgraduate',
    duration: '2 Years',
    eligibility: 'B.Com or equivalent commerce degree',
    admissionProcess: 'University entrance examination or merit of graduation marks',
    description:
      'M.Com is a two year postgraduate commerce degree specialising in advanced accounting, finance, taxation and business research.',
    overview: [
      'The Master of Commerce builds on B.Com with advanced financial management, corporate taxation, international business and research methodology.',
      'It is the usual qualification for commerce lecturer posts, and is also taken by working professionals who want a postgraduate credential for promotion in banking, accounts and finance departments.',
    ],
    highlights: [
      'Advanced accounting, finance and taxation',
      'Research methodology and project work',
      'Required for commerce lecturer posts with NET',
      'Useful for promotion in banking and accounts roles',
      'Specialisation options in finance, taxation and international business',
    ],
    subjects: [
      'Advanced Financial Management',
      'Corporate Tax Planning',
      'Managerial Economics',
      'International Business',
      'Research Methodology',
      'Dissertation or Project',
    ],
    career: [
      'Commerce lecturer after NET or PhD',
      'Senior accountant and finance officer',
      'Tax consultant',
      'Banking and insurance officer',
      'Corporate finance and audit roles',
    ],
    faqs: [
      {
        question: 'M.Com or MBA after B.Com?',
        answer:
          'M.Com goes deeper into commerce and suits teaching, accounts and finance specialisation. MBA is broader and suits general management careers.',
      },
      {
        question: 'Can BBA graduates do M.Com?',
        answer:
          'Some universities accept BBA graduates, others require B.Com. Check the eligibility rule of the specific university.',
      },
      {
        question: 'Does M.Com help in banking examinations?',
        answer:
          'The accounting and finance depth helps in the professional knowledge sections of banking and insurance officer examinations.',
      },
    ],
  },
  {
    slug: 'b-sc',
    name: 'Bachelor of Science (B.Sc)',
    shortName: 'B.Sc',
    category: 'Science',
    level: 'Undergraduate',
    duration: '3 Years',
    eligibility: '10+2 with science subjects',
    admissionProcess: 'Merit of class 12 marks or university entrance test',
    description:
      'B.Sc is a three year science degree with specialisation options in physics, chemistry, biology, mathematics, computer science, agriculture and allied subjects.',
    overview: [
      'The Bachelor of Science combines theory with regular laboratory work. You choose a subject combination or an honours specialisation that determines your postgraduate and career options.',
      'B.Sc is the base degree for M.Sc and research careers, for B.Ed if you want to teach science, and for a wide range of laboratory, technical and government scientific posts.',
    ],
    highlights: [
      'Laboratory practical work in every semester',
      'Honours specialisation available',
      'Foundation for M.Sc, research and teaching',
      'Accepted for technical and scientific government recruitment',
      'Wide subject choice across pure and applied sciences',
    ],
    subjects: [
      'Physics',
      'Chemistry',
      'Mathematics',
      'Botany and Zoology',
      'Computer Science',
      'Practical Laboratory Work',
    ],
    career: [
      'Laboratory technician and scientific assistant',
      'Research assistant in institutes and universities',
      'Science teacher with B.Ed',
      'Quality control in food, pharma and chemical industry',
      'Higher studies through M.Sc and PhD',
    ],
    faqs: [
      {
        question: 'Which B.Sc subject combination should I take?',
        answer:
          'Pick according to your postgraduate plan. PCM suits physics, mathematics and computing paths, while ZBC suits life sciences, biotechnology and medical laboratory paths.',
      },
      {
        question: 'Can I teach after B.Sc?',
        answer:
          'Yes. Add a B.Ed to teach science in schools, or an M.Sc with NET for college level teaching.',
      },
      {
        question: 'Is B.Sc honours better than general B.Sc?',
        answer:
          'Honours goes deeper into one subject and is generally preferred for M.Sc admission and research.',
      },
    ],
  },
  {
    slug: 'llb',
    name: 'Bachelor of Laws (LL.B)',
    shortName: 'LL.B',
    category: 'Law',
    level: 'Undergraduate',
    duration: '3 Years',
    eligibility: "Bachelor's degree in any discipline with the minimum marks set by the university",
    admissionProcess: 'University law entrance test or merit of graduation marks',
    description:
      'LL.B is a three year professional law degree for graduates, covering constitutional law, criminal law, contracts, property and procedure, and leading to enrolment as an advocate.',
    overview: [
      'The three year LL.B is designed for students who have already completed a degree. It covers the core of Indian law along with moot courts, legal drafting and internships with advocates and firms.',
      'After completing an LL.B from a Bar Council of India recognised institution and clearing the All India Bar Examination, graduates can enrol with a state bar council and practise as advocates.',
    ],
    highlights: [
      'Open to graduates from any discipline',
      'Moot court, mooting and legal drafting practice',
      'Internships with advocates, firms and legal aid clinics',
      'Recognised by the Bar Council of India',
      'Leads to AIBE and enrolment as an advocate',
    ],
    subjects: [
      'Constitutional Law',
      'Law of Contract',
      'Criminal Law and Procedure',
      'Civil Procedure and Evidence',
      'Property and Family Law',
      'Professional Ethics and Moot Court',
    ],
    career: [
      'Advocate in district and high courts',
      'Corporate legal advisor and in house counsel',
      'Judicial services after the state judiciary examination',
      'Legal officer in banks and public sector undertakings',
      'Legal research and compliance roles',
    ],
    faqs: [
      {
        question: 'Can I practise immediately after LL.B?',
        answer:
          'You must first enrol with a state bar council and clear the All India Bar Examination before practising in court.',
      },
      {
        question: 'Three year LL.B or five year integrated law?',
        answer:
          'The three year LL.B is for graduates. The five year integrated programme is taken straight after class 12 and saves a year overall.',
      },
      {
        question: 'Is a BCI recognised college important?',
        answer:
          'It is essential. A degree from a college not recognised by the Bar Council of India will not allow you to enrol as an advocate.',
      },
    ],
  },
  {
    slug: 'ba-llb',
    name: 'BA LL.B Integrated Law Programme',
    shortName: 'BA LL.B',
    category: 'Law',
    level: 'Undergraduate',
    duration: '5 Years',
    eligibility: '10+2 with at least 45 to 50% marks',
    admissionProcess: 'CLAT, AILET or university level law entrance examination',
    description:
      'BA LL.B is a five year integrated law degree taken after class 12 that combines arts subjects with a full law curriculum and leads to enrolment as an advocate.',
    overview: [
      'The integrated BA LL.B lets students begin legal education straight after class 12. Early years mix arts subjects such as political science, sociology and economics with foundational law papers, and later years are entirely law.',
      'Moot courts, internships from the first year and legal aid work are built into the programme, so integrated law graduates usually enter practice with more courtroom exposure than three year LL.B students.',
    ],
    highlights: [
      'Entry straight after class 12, one year saved overall',
      'Arts subjects integrated with the law curriculum',
      'Compulsory internships in every year',
      'Moot court, client counselling and drafting practice',
      'Bar Council of India recognised route to advocacy',
    ],
    subjects: [
      'Political Science, Sociology and Economics',
      'Constitutional Law',
      'Law of Contract and Torts',
      'Criminal Law and Procedure',
      'Corporate and Commercial Law',
      'Moot Court and Internship',
    ],
    career: [
      'Advocate in trial and appellate courts',
      'Corporate lawyer and in house counsel',
      'Judicial services after the state judiciary examination',
      'Legal consultant in compliance and policy',
      'Litigation associate in law firms',
    ],
    faqs: [
      {
        question: 'Which entrance exam is needed for BA LL.B?',
        answer:
          'CLAT for national law universities, AILET for NLU Delhi, and separate entrance tests or merit admission for many state and private universities.',
      },
      {
        question: 'BA LL.B or BBA LL.B?',
        answer:
          'BA LL.B pairs law with humanities and suits litigation, judiciary and policy work. BBA LL.B pairs law with management and suits corporate and commercial practice.',
      },
      {
        question: 'Is the five year degree better than the three year LL.B?',
        answer:
          'Both lead to the same advocate enrolment. The five year route saves a year and gives longer legal exposure, while the three year route suits those who have already graduated.',
      },
    ],
  },
];

/** Ordered category list, derived so listings and the catalogue never drift apart. */
export const courseCategories: { category: string; courses: Course[] }[] = courses.reduce(
  (acc, course) => {
    const existing = acc.find((group) => group.category === course.category);
    if (existing) {
      existing.courses.push(course);
    } else {
      acc.push({ category: course.category, courses: [course] });
    }
    return acc;
  },
  [] as { category: string; courses: Course[] }[]
);

export const courseSlugs: string[] = courses.map((course) => course.slug);

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

/** Courses shown in the footer and home page, kept short on purpose. */
export const featuredCourseSlugs = [
  'bed',
  'deled',
  'gnm',
  'bsc-nursing',
  'bmlt',
  'd-pharmacy',
  'bca',
  'mba',
  'ba-llb',
];
