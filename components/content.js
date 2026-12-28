// All site wording lives here, so it can be edited without touching the layout.
// Text is carried over from the original nexcon.co.in pages.
export const email = 'nexcon.co.in@gmail.com';
export const phones = ['+91 94929 77000', '+91 99496 70000'];
export const hours = 'Monday to Friday, 9 AM to 6 PM';

// The four core services: name and link, as they appear in the Services menu.
// Each page's full text is in services.js.
export const servicePages = [
  ['Career Assessment & Guidance', '/services/career-guidance/'],
  ['Profile Building', '/services/profile-building/'],
  ['Communication & Skills Development', '/services/communication-skills/'],
  ['University Admissions', '/services/university-admissions/'],
];
export const completeJourney = ['Complete University Admissions Journey', '/services/#complete-journey', 'All four services in one plan, from career discovery to university applications.'];

export const nav = [
  ['About', '/about/'],
  ['Services', '/services/', servicePages],
  ['Case studies', '/case-studies/'],
  ['Placements', '/placements/'],
  ['Testimonials', '/testimonials/'],
  ['Contact', '/contact/'],
];

export const stages = [
  { n: '01', name: 'Discover', line: 'Understand yourself.',
    items: ['Career assessments', 'Aptitude analysis', 'Interest mapping', 'Personality profiling', 'Career guidance'],
    services: [
      ['Psychometric test and career analysis', 'High schoolers, undergraduates, postgraduates and working professionals', 'Backed by 25+ years of industry expertise, our psychometric assessments offer in-depth insights into your aptitude, interests and personality, followed by a personalised career roadmap and a one-on-one expert counselling session.'],
      ['Career guidance package', 'One-time support', 'Focused career guidance through psychometric testing, a one-on-one strategy session, career pathway planning, skill-building recommendations, and personalised college and course mapping to support informed decision-making.'],
    ], },
  { n: '02', name: 'Experience', line: 'Try before you decide.',
    items: ['Immersion programmes', 'Experiential learning', 'Practical exploration'],
    services: [
      ['Internship support', 'High school, undergraduate and postgraduate students', 'End-to-end internship support, including career consultation, profile enhancement, application assistance and finalisation.'],
      ['Peer advisory network', 'University applicants', 'From students, for students. Personalised mentorship from top university alumni, covering applications, essays, interview tips and campus insights.'],
    ], },
  { n: '03', name: 'Build', line: 'Turn curiosity into capability.',
    items: ['Profile building', 'Research projects', 'Leadership initiatives', 'Writing & communication', 'AI & presentation skills'],
    services: [
      ['Career roadmap and planning', 'Grades 8 to 12 and undergraduate students', 'Personalised career guidance and profile building through subject and extracurricular planning, tailored university shortlisting, and skill enhancement via internships and short projects.'],
      ['Resume creation (ATS-friendly)', 'All age groups', 'An ATS-optimised, professionally formatted resume with keyword-rich content.'],
    ], },
  { n: '04', name: 'Apply', line: 'Take the next step.',
    items: ['University strategy', 'Applications', 'Essays', 'SAT / ACT / IELTS', 'Resume & interviews'],
    services: [
      ['Comprehensive career guidance package', 'Grades 8 to 12 and undergraduate students', 'Expert career guidance including university shortlisting, profile building, leadership development, career exploration, SAT/IELTS prep, application support and life coaching for emotional and strategic readiness.'],
      ['Essay writing support', 'High school and undergraduate applicants', 'Expert guidance for impactful essays, including brainstorming, structural improvements, multiple revisions and university-specific strategies.'],
    ], },
];

export const throughout = {
  title: 'Confidence & readiness coaching',
  sub: 'High schoolers, college students, parents and working professionals',
  text: 'Success isn’t just about qualifications and profile strength. It’s about being emotionally ready to pursue your dreams. Tailored life coaching focuses on emotional readiness, goal-setting, mindset building and long-term success strategies.',
};

// `photo` is the file name in public/images/home/, shown behind the number.
export const stats = [
  { to: 3000, label: 'Occupations', photo: 'occupations' },
  { to: 250, label: 'Career Options', photo: 'career-options' },
  { to: 79, label: 'Career Pathways', photo: 'career-pathways' },
];

export const intro = [
  'The landscape of career opportunities is transforming, and true success requires more than academic achievement. It demands vision, strategy and resilience. At NexCon, we offer career guidance, expert career counselling and bespoke life coaching, empowering individuals to craft distinguished, future-ready careers with confidence and authenticity.',
  'We don’t simply advise, we architect your journey, ensuring you are not only professionally equipped but also emotionally fortified to pursue your ambitions with clarity.',
];

export const statement =
  'We don’t push individuals into a prestigious mould. We help them discover what truly fits them.';

export const newsText =
  "Honored to be invited to address 200+ students, sharing insights on career pathways, guidance and strategic decision-making. This feature in leading regional media reflects NexCon's commitment to advancing student success and next-gen career development.";
export const why = ['Process-driven', 'Authentic career guidance', 'Personalised career support', 'Emotional readiness', 'Career satisfaction'];

// `file` is the logo's name in public/images/universities/; `short` shows until the logo is added.
export const universities = [
  { file: 'nus', short: 'NUS', name: 'National University of Singapore' },
  { file: 'lse', short: 'LSE', name: 'London School of Economics and Political Science' },
  { file: 'northeastern', short: 'NEU', name: 'Northeastern University' },
  { file: 'northwestern', short: 'NU', name: 'Northwestern University' },
  { file: 'srishti', short: 'SMI', name: 'Srishti Manipal Institute of Art, Design and Technology' },
  { file: 'nyu', short: 'NYU', name: 'New York University' },
  { file: 'ashoka', short: 'Ashoka', name: 'Ashoka University' },
  { file: 'fordham', short: 'Fordham', name: 'Fordham University' },
  { file: 'op-jindal', short: 'JGU', name: 'O.P. Jindal Global University' },
  { file: 'case-western', short: 'CWRU', name: 'Case Western Reserve University' },
  { file: 'bristol', short: 'Bristol', name: 'University of Bristol' },
  { file: 'purdue', short: 'Purdue', name: 'Purdue University' },
  { file: 'arizona-state', short: 'ASU', name: 'Arizona State University' },
  { file: 'texas-am', short: 'TAMU', name: 'Texas A&M University' },
  { file: 'smu', short: 'SMU', name: 'Singapore Management University' },
  { file: 'ut-dallas', short: 'UTD', name: 'The University of Texas at Dallas' },
  { file: 'berklee', short: 'Berklee', name: 'Berklee College of Music' },
  { file: 'ntu', short: 'NTU', name: 'Nanyang Technological University' },
  { file: 'miami', short: 'Miami', name: 'University of Miami' },
  { file: 'pittsburgh', short: 'Pitt', name: 'University of Pittsburgh' },
  { file: 'trinity-dublin', short: 'TCD', name: 'Trinity College Dublin, The University of Dublin' },
];

// About us page. Wording is exactly as Rishab sent it (Dec 21 2026): do not reword.
export const story = [
  'In today’s fast-changing world, there’s a gap between what we learn in structured education and the skills needed to succeed in the real world. This isn’t the fault of any one system—it’s a challenge we all face as industries evolve faster than traditional learning can keep up.',
  'At NexCon, we aim to bridge this divide. We believe education should do more than inform—it should inspire, empower, and equip people to step into their future with clarity and confidence. NexCon is built to connect knowledge with application, passion with purpose, and ambition with meaningful opportunities.',
  'Our mission goes beyond traditional career guidance. We’re here to help individuals build careers that feel right—careers that reflect their values, embrace their strengths, and align with their unique definition of success. Whether that path leads to established professions or newly emerging fields, we support every journey with respect, care, and purpose.',
  'NexCon operates on a foundation of integrity, innovation, and inclusion. We are an ethical organisation that values your trust, placing privacy at the core of everything we do—your data stays with you. We’re not just a platform; we’re a partner in your growth. Through mentorship, counselling, hands-on experiences, and tailored guidance, we help you transform potential into achievement and aspirations into reality.',
];
export const team = [
  { name: 'Vedika Agarwal', role: 'CEO & Founder', tone: 'sand', photo: null,
    linkedin: 'https://www.linkedin.com/in/vedika-agarwal-6a03a726a/',
    bio: 'Vedika Agarwal is driven by a passion for bridging the gap between academic knowledge and real-world application. A Kala Ratna Awardee, published author, poet and entrepreneur, she has founded social enterprises, worked extensively in corporate communications and collaborated with international journals, NGOs, and impact-driven organizations. While pursuing her BSc in Economics and Management, she also works at a multinational IT services and consulting company, bringing together corporate expertise with her commitment to education and sustainability.' },
  { name: 'Shruti Kaul', role: 'Advisor', tone: 'navy', photo: null,
    linkedin: 'https://www.linkedin.com/in/shrutikauldhar/',
    bio: "Shruti Kaul is an experienced business professional with expertise in career development and education. With a Master's in Information Management and an MBA, she has a strong foundation in business strategy, marketing, and student counselling. Having worked with leading institutions, Shruti has helped individuals unlock their full potential. As an Advisor at NexCon, she leverages her insights and practical approach to guide students and professionals in navigating and advancing their careers." },
];

// Rishab picked these four for the About us page (Dec 21 2026). 'Grow daily' was dropped.
export const values = ['Clarity first', 'Purpose over prestige', 'Own your path', 'Respect every hour'];

// The compass on About us. Wording is Rishab's (Dec 28 2026), minus the words he crossed out: do not reword.
// `icon` names a drawing in Compass.jsx. The last part of the title is set in the orange italic.
export const field = {
  title: ['This is your field guide', 'to what’s', 'worth pursuing.'],
  text: 'We teach you how to explore the landscape, gather real evidence, and build an application that actually reflects your direction.',
  sides: [
    { title: 'FIELD WORK & EXPLORATION', ways: [
      { icon: 'book', title: 'Major & Career Scouting', text: 'Look past generic major names. Investigate how fields actually operate before you apply.' },
      { icon: 'lens', title: 'Hypothesis Testing', text: 'Test drive subjects and projects early so you don’t commit to a path you hate.' },
      { icon: 'notes', title: 'Collecting Evidence', text: 'Document what actually energizes you vs. what just looks good on paper.' },
      { icon: 'route', title: 'Landscape Mapping', text: 'Understand university programs, hidden opportunities, and what schools actually look for.' },
    ] },
    { title: 'APPLICATION & STORY SYNTHESIS', ways: [
      { icon: 'folder', title: 'Proof-of-Work', text: 'Develop genuine personal projects and case studies based on your real curiosity.' },
      { icon: 'pencil', title: 'Personal Voice', text: 'Write essays that sound like you—grounded in real experiences, not admissions tropes.' },
      { icon: 'fork', title: 'Strategic School Fit', text: 'Target universities and programs that actually match your strengths, not just rankings.' },
      { icon: 'star', title: 'Conviction', text: 'Apply with true clarity and direction—showing colleges exactly who you are and why.' },
    ] },
  ],
  result: ['The Result:', 'You don’t just build a profile. You find a direction worth pursuing.'],
};

// What NexCon has actually done, from the original site.
export const work = [
  { tag: 'Thought leadership', title: 'Career awareness, on stage',
    text: 'Recognised as a voice in next-gen career development, NexCon addressed an audience of 200+ students on career pathways, strategic decision-making and future readiness.', tone: 'navy' },
  { tag: 'NexCon × Kalpataru', title: 'Young Diplomats Program',
    text: 'Builds diplomatic skills, global awareness and leadership in young people. Since September 2024 it has taught 20+ children aged 9 to 14, including special camps, in two-hour Saturday classes for junior and senior batches.', tone: 'clay' },
];

// Students placed through NexCon. To add one, copy an entry and fill it in; the page lays itself out.
// `file` is the photo name in public/images/placements/ (see PHOTOS.md). Leave out `cohort` if unknown.
// Each acceptance is [university, course]; leave the course out if there isn't one.
export const placements = [
  { name: 'Hanish Sagar', school: 'Sreenidhi International School', cohort: '2026', file: 'hanish-sagar',
    acceptances: [
      ['Tetr College of Business', 'BS Management & Technology'],
      ['Temple University'],
      ['Loyola Marymount University'],
      ['University of Birmingham', 'BSc Business Management'],
      ['Middlesex University'],
    ] },
  { name: 'Izaan Lakhani', school: 'Suchitra Academy', cohort: '2026', file: 'izaan-lakhani',
    acceptances: [
      ['Tetr College of Business', 'BS Management & Technology'],
      ['University of Birmingham Dubai', 'BSc'],
    ] },
  { name: 'Aryaman Aisola', school: 'Hyderabad Public School (HPS)', cohort: '2026', file: 'aryaman-aisola',
    acceptances: [['University of Edinburgh', 'Computer Science and Mathematics']] },
  { name: 'Asmitha Gorantla', school: 'Gaudium School', cohort: '2027', file: 'asmitha-gorantla',
    acceptances: [['Savannah College of Art and Design']] },
];

// From the original site. Check permission before launch.
export const testimonials = [
  { quote: 'NexCon provided an incredibly enriching internship experience, offering hands-on learning and valuable industry exposure. The supportive mentors and practical projects helped me grow both professionally and personally. Highly recommended for anyone looking to kickstart their career!', name: 'Rishi Gupta', role: 'Internship' },
  { quote: 'Thank you so much Vedika. This step one was so insightful and elaborate. A very scientific approach as well.', name: 'Dr Palavi Kadam', role: 'Career guidance' },
  { quote: 'Shadowing a data analyst showed me what my future could look like. Thank you, NexCon!', name: 'Job shadowing participant', role: 'Job shadowing' },
  { quote: 'This program gave me a clear direction for my next steps in education and career.', name: 'Job shadowing participant', role: 'Job shadowing' },
  { quote: 'Learning from my mentor was the highlight of my year!', name: 'Job shadowing participant', role: 'Job shadowing' },
];

export const faqs = [
  ['What is NexCon?', ['NexCon is a platform focused on career development and technical education (CTE). We offer services like job shadowing, internships, mentorship, career counselling and skill assessments to help individuals explore and excel in their chosen fields.']],
  ['Who can benefit from NexCon’s services?', ['Our services are designed for:'], ['High school and college students exploring career options.', 'Young professionals looking for career guidance and mentorship.', 'Individuals seeking practical exposure to different industries.']],
  ['What is job shadowing, and how does it work at NexCon?', ['Job shadowing allows participants to observe professionals in real-world settings. NexCon connects you with industry experts, giving you hands-on insights into their daily tasks and responsibilities.']],
  ['Do you offer virtual or in-person internships?', ['We provide both virtual and in-person internships, depending on the industry and availability. Virtual internships offer flexibility while delivering impactful learning experiences.']],
  ['How does NexCon’s career counselling service work?', ['Our career counsellors provide personalised guidance by:'], ['Understanding your interests, strengths and goals.', 'Recommending academic or career paths that align with your aspirations.', 'Offering strategies to build a successful career roadmap.', 'Assisting you with college shortlisting and applications.']],
  ['Are NexCon’s services suitable for beginners with no prior experience?', ['Absolutely. Our programs are designed for all levels, from beginners to those with some experience. We tailor our services to meet your individual needs.']],
  ['How do I sign up for NexCon programs?', ['You can sign up through our website by:'], ['Browsing available programs.', 'Selecting the service(s) of interest.', 'Completing the registration form and payment, if applicable.']],
  ['What industries do your programs cover?', ['We cover a range of industries, including:'], ['Technology', 'Healthcare', 'Business and finance', 'Creative arts', 'Marketing and communications']],
  ['What is the duration of your programs?', ['The duration varies depending on the program, industry and the partner company.']],
  ['How does mentorship and counselling work at NexCon?', ['Our mentorship and counselling programs pair participants with experienced professionals who provide:'], ['Career advice.', 'Industry insights and networking opportunities.', 'Guidance on navigating challenges and achieving goals.', 'University shortlisting and applications.']],
  ['What are skill assessments, and why are they important?', ['Skill assessments evaluate your current abilities and help us identify areas where you can improve. They are a great starting point for career planning.']],
  ['Can I get a letter of recommendation from NexCon?', ['Yes. Upon successful completion of our programs, we provide letters of recommendation based on your performance and participation.']],
  ['How can I contact NexCon for additional queries?', [`Email ${'nexcon.co.in@gmail.com'}, or call +91 94929 77000 or +91 99496 70000.`]],
];

// Opening lines of the Services page, worded exactly as sent. The four services themselves are in services.js.
export const servicesIntro = {
  label: 'Our Services',
  title: 'We don’t just tell you what to do, we PLAN it with you',
  text: 'Success isn’t just about qualifications and profile strength, it’s about being emotionally ready to pursue your dreams. Our personalized career guidance and life coaching services support students, professionals and adults at every stage of their journey.',
};
