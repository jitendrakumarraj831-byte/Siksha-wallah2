export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  /** ISO date used for display and for the sitemap lastModified value. */
  date: string;
  readTime: string;
  category: string;
  image: string;
  content: string;
  relatedPosts: string[];
}

type BlogPostData = Omit<BlogPost, 'slug' | 'excerpt'>;

const posts: Record<string, BlogPostData> = {
  'choose-right-course': {
    title: 'How to Choose the Right Course for Your Future',
    author: 'Priya Singh',
    date: '2024-06-20',
    readTime: '5 min read',
    category: 'Career Guidance',
    image: '📚',
    content: `
Choosing the right course is one of the most important decisions in your educational journey. It sets the foundation for your career and determines the opportunities available to you in the future. In this comprehensive guide, we'll explore the key factors you should consider when making this crucial decision.

## Understanding Your Interests

The first step is to identify what genuinely interests you. Don't choose a course just because it's popular or your friends are pursuing it. Think about:
- What subjects did you enjoy in school?
- What problems do you like solving?
- What activities make you lose track of time?

## Assessing Your Strengths

Every course has different skill requirements. Some require strong mathematical abilities, while others need creative thinking or communication skills. Reflect on:
- Your academic strengths
- Your personality traits
- Your learning style (visual, auditory, hands-on)

## Market Demand and Job Prospects

While passion is important, practical considerations matter too. Research:
- Job market demand for the course
- Average salary expectations
- Growth prospects in the field
- Geographic opportunities

## Consulting with Experts

Don't hesitate to seek guidance from educational counselors who have extensive experience. Our team at Siksha Wallah can help you:
- Understand different course options
- Evaluate your strengths and interests
- Align your choice with market demands
- Plan your educational path

## Making the Final Decision

After considering all factors, trust your instincts. The best course is one that aligns with your interests, matches your abilities, and offers good career prospects.

Remember, it's not about finding the "perfect" course, but rather finding the right course for YOU. Take your time, research thoroughly, and don't hesitate to seek professional guidance.
    `,
    relatedPosts: ['nursing-entrance-tips', 'mba-career-prospects'],
  },
  'nursing-entrance-tips': {
    title: 'Top Tips for Cracking Nursing Entrance Exams',
    author: 'Dr. Rajesh Kumar',
    date: '2024-06-18',
    readTime: '7 min read',
    category: 'Exam Tips',
    image: '🏥',
    content: `
Nursing entrance exams can be challenging, but with the right preparation strategy, you can definitely crack them. In this guide, we'll share proven tips that have helped hundreds of students succeed.

## Understanding the Exam Pattern

Before you start studying, thoroughly understand:
- The exam format and structure
- Number of questions and types
- Marking scheme
- Time duration
- Syllabus coverage

## Create a Study Schedule

Consistency is key to success:
- Study for 3-4 hours daily
- Break subjects into manageable chunks
- Allocate more time to difficult topics
- Include revision time in your schedule

## Focus on Core Concepts

Rather than memorizing facts:
- Understand the underlying concepts
- Learn the "why" behind processes
- Connect different topics
- Apply concepts to real-world scenarios

## Practice with Mock Tests

Practice tests are crucial:
- Take mock tests regularly
- Analyze your performance
- Identify weak areas
- Work on improving weak subjects

## Important Subjects to Master

Priority subjects for nursing exams:
- Biology (anatomy, physiology, microbiology)
- Chemistry (organic and inorganic)
- Physics (mechanics, thermodynamics)
- General knowledge and current affairs

## Health and Wellness During Preparation

Don't neglect your well-being:
- Get adequate sleep
- Exercise regularly
- Eat healthy food
- Manage stress effectively

## Last-Minute Tips

Just before the exam:
- Revise key concepts
- Don't try to learn new topics
- Get a good night's sleep
- Stay calm and confident

Our team at Siksha Wallah provides comprehensive coaching for all major nursing entrance exams. Get in touch for personalized guidance.
    `,
    relatedPosts: ['choose-right-course', 'scholarship-opportunities'],
  },
  'bed-admission-guide': {
    title: 'Understanding B.Ed Admission Process in 2024',
    author: 'Ms. Anjali Patel',
    date: '2024-06-15',
    readTime: '8 min read',
    category: 'Admission Guide',
    image: '🎓',
    content: `
The B.Ed admission process can vary significantly depending on the state and university. This comprehensive guide will help you navigate the admission process successfully.

## Eligibility Criteria

To pursue B.Ed, you need to meet these basic requirements:
- Bachelor's degree in any stream
- Minimum 50% marks in your bachelor's degree
- Age limit varies by state (usually no upper age limit)

## Important Documents

Keep these documents ready:
- Bachelor's degree certificate
- Mark sheets
- Identity proof (Aadhar, PAN, etc.)
- Category certificate (if applicable)
- Application fee receipt

## Application Process

The typical process includes:
1. Online registration on official website
2. Fill application form with correct details
3. Upload required documents
4. Pay application fee (usually ₹500-1000)
5. Print and keep confirmation receipt

## Merit List and Selection

After applications close:
- Merit lists are published based on qualifying exam scores
- Counseling sessions are scheduled
- Candidates are called for document verification
- Final admission letter is issued

## Course Options and Specializations

B.Ed programs typically offer:
- Science stream specialization
- Mathematics specialization
- Language specialization (Hindi, English, etc.)
- Social Studies specialization

## Timeline for 2024

Key dates to remember:
- Application submission: Varies by university
- Merit list release: Usually 2-3 weeks after deadline
- Counseling: Following merit list announcement
- Classes begin: July-August

## Tips for Successful Admission

- Apply early to avoid technical issues
- Keep all documents ready
- Choose your preferences carefully
- Attend counseling sessions on time
- Complete all verification formalities

## Our Support

At Siksha Wallah, we provide complete guidance for B.Ed admission including:
- Document preparation assistance
- Counseling for choice selection
- Follow-up support during admission process
    `,
    relatedPosts: ['choose-right-course', 'study-tips'],
  },
  'mba-career-prospects': {
    title: 'Career Prospects in MBA Program',
    author: 'Mr. Akshay Sharma',
    date: '2024-06-12',
    readTime: '6 min read',
    category: 'Career Guidance',
    image: '💼',
    content: `
An MBA degree opens doors to numerous career opportunities across industries. Let's explore the diverse paths available to MBA graduates.

## Corporate Management

MBA graduates are highly sought after for:
- Business management roles
- Operations management
- Strategy and planning
- Human resource management

Average salary: ₹8-15 LPA for entry-level positions

## Finance and Banking

Financial sector opportunities:
- Investment banking
- Financial analysis
- Risk management
- Treasury management

Many MBA graduates work with top banks and financial institutions, earning premium salaries.

## Consulting

Management consulting is a popular choice:
- Strategy consulting
- Business transformation
- Market analysis
- Implementation management

## Entrepreneurship

Start your own venture with:
- Business planning expertise
- Financial management knowledge
- Strategic thinking skills
- Network of professionals

## Salary Expectations

MBA graduates typically earn:
- Entry level: ₹8-12 LPA
- After 5 years: ₹15-25 LPA
- Senior positions: ₹30+ LPA

## Global Opportunities

An MBA opens international doors:
- Work abroad opportunities
- Multinational companies
- Global career networks
- International recognition

## Choosing the Right MBA Program

Consider:
- College reputation and accreditation
- Curriculum and specializations
- Placement records
- Alumni network
- Fees and financial aid

## How We Can Help

Siksha Wallah provides complete guidance for MBA admission including:
- College selection based on your profile
- Entrance exam preparation
- Interview coaching
- Career planning after MBA
    `,
    relatedPosts: ['choose-right-course', 'scholarship-opportunities'],
  },
  'bca-study-strategies': {
    title: 'Study Strategies for BCA Success',
    author: 'Ms. Priya Verma',
    date: '2024-06-10',
    readTime: '6 min read',
    category: 'Study Tips',
    image: '💻',
    content: `
BCA (Bachelor of Computer Applications) requires a balance of theoretical knowledge and practical coding skills. Here are proven strategies for success.

## Balance Theory and Practice

Successful BCA students:
- Study theory concepts thoroughly
- Practice coding regularly
- Build small projects
- Participate in coding contests

## Programming Languages Focus

Master the core languages:
- C/C++ (fundamental)
- Java (object-oriented)
- Python (practical applications)
- Web development (HTML, CSS, JavaScript)

## Time Management

Plan your study schedule:
- Daily programming practice: 2-3 hours
- Conceptual learning: 2 hours
- Project work: 2-3 hours
- Revision: 1 hour

## Learning Resources

Utilize multiple resources:
- Textbooks for concepts
- Online platforms (Codecademy, HackerRank, etc.)
- YouTube tutorials
- Peer learning groups

## Project-Based Learning

Apply knowledge through projects:
- Desktop applications
- Web applications
- Data analysis projects
- Real-world problem solving

## Internship Opportunities

Take advantage of:
- Summer internships
- Industry mentorship
- Real-world experience
- Building your portfolio

## Interview Preparation

For placements, prepare:
- Data structures and algorithms
- System design concepts
- Technical communication
- Behavioral interviews

## Success Tips

- Start coding early
- Build a strong portfolio
- Participate in hackathons
- Network with professionals
- Keep learning new technologies

BCA graduates have excellent job prospects in software development, web development, and IT consulting. Get proper guidance and you'll excel in your career.
    `,
    relatedPosts: ['choose-right-course', 'mba-career-prospects'],
  },
  'scholarship-opportunities': {
    title: 'Scholarship Opportunities for Higher Education',
    author: 'Mr. Vikram Singh',
    date: '2024-06-08',
    readTime: '7 min read',
    category: 'Scholarships',
    image: '🎁',
    content: `
Financial constraints shouldn't stop you from pursuing your dreams. There are numerous scholarship opportunities available. Let's explore them.

## Government Scholarships

India offers several government-sponsored scholarships:
- Merit-based scholarships
- Income-based scholarships
- Category-specific scholarships (SC/ST/OBC)
- Girl child scholarships
- Minority community scholarships

## Central Government Schemes

Popular schemes include:
- Post Matric Scholarship
- Prime Minister Special Scholarship
- National Scholarships Portal (NSP)

## State Government Scholarships

Many states offer:
- Merit scholarships
- Professional course scholarships
- Women scholarships
- Minority scholarships

## University-Level Scholarships

Most universities provide:
- Academic merit scholarships
- Sports scholarships
- Research scholarships
- Need-based financial aid

## Private Organization Scholarships

Corporate and NGO scholarships:
- Corporate CSR scholarships
- NGO grants
- Foundation scholarships
- Industry-specific scholarships

## Application Process

General steps:
1. Check eligibility criteria
2. Prepare required documents
3. Apply online or offline as specified
4. Submit supporting documents
5. Wait for selection results
6. Accept scholarship offer

## Tips for Scholarship Success

- Start early (don't wait for deadlines)
- Prepare strong applications
- Maintain good academic records
- Highlight achievements and strengths
- Apply to multiple scholarships
- Read eligibility criteria carefully

## Common Requirements

Most scholarships require:
- Academic transcripts
- Income certificate (for need-based)
- Category certificate
- Essay or statement of purpose
- Recommendation letters
- Identity proof

## Application Timelines

- Announce: Typically January-June
- Application deadline: Varies
- Selection: 2-3 months after deadline
- Disbursement: Academic year start

## Our Assistance

At Siksha Wallah, we help you:
- Identify suitable scholarships
- Prepare strong applications
- Gather required documents
- Improve your chances of selection

Don't let financial barriers stop your education. Explore scholarships and pursue your dreams.
    `,
    relatedPosts: ['choose-right-course', 'bed-admission-guide'],
  },
};

const excerpts: Record<string, string> = {
  'choose-right-course':
    'Explore the key factors to consider when selecting an academic or professional course that aligns with your career goals.',
  'nursing-entrance-tips':
    'Learn effective strategies and study techniques to excel in nursing entrance exams and secure admission in top colleges.',
  'bed-admission-guide':
    'A comprehensive guide to the B.Ed admission process, eligibility criteria, and important dates you need to know.',
  'mba-career-prospects':
    'Discover the diverse career opportunities available after completing an MBA degree.',
  'bca-study-strategies':
    'Master the art of studying for computer applications with proven techniques and resources.',
  'scholarship-opportunities':
    'Explore various scholarship options available for your higher education journey.',
};

export const blogPosts: BlogPost[] = Object.entries(posts)
  .map(([slug, post]) => ({
    ...post,
    slug,
    excerpt: excerpts[slug] ?? `${post.content.trim().slice(0, 152)}...`,
  }))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export const blogSlugs: string[] = blogPosts.map((post) => post.slug);

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export const blogCategories: string[] = Array.from(
  new Set(blogPosts.map((post) => post.category))
);
