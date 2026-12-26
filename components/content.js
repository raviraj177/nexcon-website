// All site wording lives here, so it can be edited without touching the layout.
// Text is carried over from the original nexcon.co.in pages.
export const email = 'nexcon.co.in@gmail.com';
export const phones = ['+91 94929 77000', '+91 99496 70000'];
export const hours = 'Monday to Friday, 9 AM to 6 PM';

export const servicePages = [
  ['Internships', '/services/internships/'],
  ['Mentorship & counselling', '/services/mentorship/'],
  ['Job shadowing', '/services/job-shadowing/'],
  ['Youth opportunities', '/services/youth-opportunities/'],
];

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
    items: ['Career identification', 'Psychometrics', 'Counselling', 'Career exploration'],
    services: [
      ['Psychometric test and career analysis', 'High schoolers, undergraduates, postgraduates and working professionals', 'Backed by 25+ years of industry expertise, our psychometric assessments offer in-depth insights into your aptitude, interests and personality, followed by a personalised career roadmap and a one-on-one expert counselling session.'],
      ['Career guidance package', 'One-time support', 'Focused career guidance through psychometric testing, a one-on-one strategy session, career pathway planning, skill-building recommendations, and personalised college and course mapping to support informed decision-making.'],
    ],
    more: [['Mentorship & counselling', '/services/mentorship/']] },
  { n: '02', name: 'Experience', line: 'Try before you decide.',
    items: ['Immersion programs', 'Founder mentorship', 'Job shadowing', 'Industry exposure'],
    services: [
      ['Internship support', 'High school, undergraduate and postgraduate students', 'End-to-end internship support, including career consultation, profile enhancement, application assistance and finalisation.'],
      ['Peer advisory network', 'University applicants', 'From students, for students. Personalised mentorship from top university alumni, covering applications, essays, interview tips and campus insights.'],
    ],
    more: [['Internships', '/services/internships/'], ['Job shadowing', '/services/job-shadowing/']] },
  { n: '03', name: 'Build', line: 'Turn curiosity into capability.',
    items: ['Capstone projects', 'Research', 'Leadership', 'Portfolio development', 'Profile building'],
    services: [
      ['Career roadmap and planning', 'Grades 8 to 12 and undergraduate students', 'Personalised career guidance and profile building through subject and extracurricular planning, tailored university shortlisting, and skill enhancement via internships and short projects.'],
      ['Resume creation (ATS-friendly)', 'All age groups', 'An ATS-optimised, professionally formatted resume with keyword-rich content.'],
    ],
    more: [['Youth opportunities', '/services/youth-opportunities/']] },
  { n: '04', name: 'Apply', line: 'Take the next step.',
    items: ['University strategy', 'Applications', 'Essays', 'SAT / ACT / IELTS', 'Interviews'],
    services: [
      ['Comprehensive career guidance package', 'Grades 8 to 12 and undergraduate students', 'Expert career guidance including university shortlisting, profile building, leadership development, career exploration, SAT/IELTS prep, application support and life coaching for emotional and strategic readiness.'],
      ['Essay writing support', 'High school and undergraduate applicants', 'Expert guidance for impactful essays, including brainstorming, structural improvements, multiple revisions and university-specific strategies.'],
    ],
    more: [] },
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

export const whyText =
  'At NexCon, we go beyond career guidance. We cultivate purpose, confidence and lifelong growth. Our mission is to empower students, professionals and individuals at every stage of their journey with strategic career counselling, life coaching and transformative mentorship.';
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
// The story's closing paragraph, shown on its own: lead + rest read as one paragraph.
export const storyClose = ['Explore. Experience. Empower.', 'At NexCon, we’re creating a future where the bridge between learning and life isn’t just crossed—it’s celebrated.'];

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

// What NexCon has actually done, from the original site.
export const work = [
  { tag: 'Thought leadership', title: 'Career awareness, on stage',
    text: 'Recognised as a voice in next-gen career development, NexCon addressed an audience of 200+ students on career pathways, strategic decision-making and future readiness.', tone: 'navy' },
  { tag: 'NexCon × Kalpataru', title: 'Young Diplomats Program',
    text: 'Builds diplomatic skills, global awareness and leadership in young people. Since September 2024 it has taught 20+ children aged 9 to 14, including special camps, in two-hour Saturday classes for junior and senior batches.', tone: 'clay' },
  { tag: 'Peer network', title: 'From students, for students',
    text: 'Students who have completed the college application process and now study at universities in India and abroad guide younger students one-on-one on applications, programme selection, career opportunities and university life.', tone: 'sand' },
  { tag: 'Coming next', title: 'Udaan',
    text: 'Planned career awareness workshops for students in private and public schools, broadening their understanding of career paths and building skills for the future.', tone: 'dusk' },
];

export const peerNetwork = [
  'The Peer Network connects students who have completed the college application process and are currently studying at various universities or pursuing unique career paths with younger students who are exploring their options for studying abroad or within India.',
  'Through one-on-one interactions, it offers guidance on university applications, programme selection, career opportunities and navigating life at university. By bridging the gap between current students and aspiring applicants, it empowers younger generations to make informed decisions about their future education and career paths.',
];

// Students placed through NexCon. To add one, copy an entry and fill it in; the page lays itself out.
// `file` is the photo name in public/images/placements/ (see PHOTOS.md). Leave out `cohort` if unknown.
// Each acceptance is [university, course]; leave the course out if there isn't one.
// Still to add: Aryaman, Hyderabad Public School (HPS), once their acceptances arrive.
export const placements = [
  { name: 'Hanish Sagar', school: 'Sreenidhi International School', cohort: '2026', file: 'hanish-sagar',
    acceptances: [
      ['Tetr College of Business', 'BS Management & Technology'],
      ['Temple University'],
      ['Loyola Marymount University'],
      ['University of Birmingham', 'BSc Business Management'],
      ['Middlesex University'],
    ] },
  { name: 'Izaan Lakhani', school: 'Suchitra Academy', file: 'izaan-lakhani',
    acceptances: [
      ['Tetr College of Business', 'BS Management & Technology'],
      ['University of Birmingham Dubai', 'BSc'],
    ] },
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

// Detail pages under /services. Each has an intro, steps, lists and a closing call to action.
export const detail = {
  mentorship: {
    title: 'Mentorship & counselling', head: ['Guidance from', 'people who’ve been there.'],
    intro: 'At NexCon, we offer two support systems to guide you through academic and professional decisions.',
    tracks: [
      ['College counselling', 'Expert counsellors, some experienced professionals and some recent successful applicants, help with course selection, profile building and university applications.'],
      ['Professional mentorship', 'Industry professionals offer real-world insight, career clarity and skill-building tailored to your goals.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Submit your profile', 'Share your background, interests and goals through a short form.'],
      ['Expert matching', 'We pair you with a mentor or counsellor based on your needs.'],
      ['One-on-one sessions', 'Virtual or in-person sessions on academic planning, career clarity or skill development.'],
      ['Ongoing support', 'Continuous guidance, feedback and practical next steps.'],
    ],
    lists: [
      ['More than career advice: coaching for the real you', ['Career clarity', 'Emotional readiness', 'Real-world connection', 'Authentic growth']],
    ],
    note: 'For students and adults seeking emotional clarity, confidence and personal growth, a certified life coach helps with resilience, stress, mindset and life transitions.',
    cta: ['Find your mentor.', 'Tell us where you are and where you want to go. We’ll match you with the right counsellor or mentor.', 'Get started'],
  },
  'job-shadowing': {
    title: 'Job shadowing', head: ['See the work', 'before you choose it.'],
    intro: 'Job shadowing lets you observe professionals in real-world settings. NexCon connects you with industry experts for hands-on insight into their daily tasks and responsibilities.',
    tracks: [],
    stepsTitle: 'How job shadowing works',
    steps: [
      ['Register', 'Sign up and select your area of interest.'],
      ['Match', 'You’re paired with a mentor in your desired field.'],
      ['Shadow', 'Observe professionals at work for a day or a week.'],
      ['Learn', 'Gain real-world insights and clarify your career goals.'],
    ],
    lists: [
      ['Benefits of job shadowing', ['Real-world insights: understand daily responsibilities and industry expectations', 'Networking: build connections with experienced professionals', 'Career clarity: find out whether a career suits you before committing', 'Skill development: see soft and technical skills in action', 'Inspiration: gain confidence and motivation for your future career']],
      ['Your job shadowing journey', ['Pre-session preparation: a briefing on what to expect and how to prepare', 'Observation days: time with a professional, observing their daily tasks', 'Interactive opportunities: ask questions and learn directly from experts', 'Post-session reflection: evaluate your experience and receive feedback']],
    ],
    quotes: [2, 3, 4],
    cta: ['Ready to start your career exploration?', 'Pick a field you’re curious about and we’ll find someone to shadow.', 'Apply for job shadowing'],
  },
};

// Services page: the nine services in a 3 by 3 grid, worded exactly as sent for the page.
// Each `photo` is the file name to drop into public/images/services/ (see the README there).
export const servicesIntro = {
  label: 'Our Services',
  title: 'We don’t just tell you what to do, we PLAN it with you',
  text: 'Success isn’t just about qualifications and profile strength, it’s about being emotionally ready to pursue your dreams. Our personalized career guidance and life coaching services support students, professionals and adults at every stage of their journey.',
};

export const services = [
  { photo: 'resume', art: 'resume', title: 'Resume creation (ATS-Friendly)', who: 'All age groups',
    text: 'ATS-optimized, professionally formatted resume with keyword-rich content' },
  { photo: 'internship', art: 'internship', href: '/services/internships/', title: 'Internship support', who: 'High school, undergraduate and postgraduate students',
    text: 'End-to-end internship support, including career consultation, profile enhancement, application assistance and finalization' },
  { photo: 'psychometric', art: 'psychometric', title: 'Psychometric test and career analysis', who: 'High schoolers, undergraduates, postgraduates and working professionals',
    text: 'Backed by 25+ years of industry expertise, our psychometric assessments offers in-depth insights into your aptitude, interests and personality, followed by a personalized career roadmap and a one-on-one expert counseling session' },
  { photo: 'roadmap', art: 'roadmap', title: 'Career roadmap and planning', who: 'For students from Grades 8 to 12 and undergraduate students',
    text: 'Personalized career guidance and profile-building through subject and extracurricular planning, tailored university shortlisting, and skill enhancement via internships and short projects.' },
  { photo: 'peer-advisory', art: 'peers', title: 'Peer advisory network', who: 'University applicants',
    text: 'From students, for students - Receive personalized mentorship from top university alumni, covering applications, essays, interview tips and campus insights.' },
  { photo: 'essay', art: 'essay', title: 'Essay writing support', who: 'High school and undergraduate applicants',
    text: 'Expert career counseling and guidance for impactful essays, including brainstorming, structural improvements, multiple revisions and university-specific strategies.' },
  { photo: 'life-coaching', art: 'coaching', title: 'Life coaching (Emotional readiness and career success)', who: 'High schoolers, college students, parents and working professionals',
    text: 'We support your personal growth through tailored life coaching—focusing on emotional readiness, goal-setting, mindset building and long-term success strategies' },
  { photo: 'career-guidance-package', art: 'compass', title: 'Career guidance package', who: 'One time support',
    text: 'Focused career guidance through psychometric testing, a one-on-one strategy session, career pathway planning, skill-building recommendations, and personalized college and course mapping to support informed decision-making' },
  { photo: 'comprehensive-package', art: 'summit', title: 'Comprehensive career guidance package', who: 'For students from Grades 8 to 12 and undergraduate students',
    text: 'Expert career guidance including university shortlisting, profile building, leadership development, career exploration, SAT/IELTS prep, application support and life coaching to ensure emotional and strategic readiness for success' },
];

// Internship opportunities page (/services/internships). Wording exactly as sent for this page.
export const internships = {
  title: 'INTERNSHIP OPPORTUNITIES',
  intro: 'At NexCon, we offer two pathways to help you gain real-world experience, build your profile and move closer to your career goals:',
  pathways: [
    { photo: 'skillsphere', icon: 'Skillsphere program', title: 'Skillsphere program', kicker: 'Curated learning and real-time startup experience',
      text: 'A guided internship model combining structured learning with real-time projects at startups. Perfect for first-time interns to build skills, gain clarity, and grow with mentorship.' },
    { photo: 'placement', icon: 'Internship placement support', title: 'Internship placement support',
      text: 'Personalized internship matching through our network, with resume, interview prep, and end-to-end guidance—designed to help you access credible opportunities that fit your goals.' },
  ],
  howLabel: 'How It Works',
  howTitle: 'INTERNSHIPS',
  steps: [
    ['Discover your path', 'Fill out a short form so we can understand your background, interests and goals.'],
    ['Build your profile', 'We create a professional, ATS-optimized resume and prepare you for interviews.'],
    ['Explore opportunities', 'Based on your profile, we recommend curated learning experiences or connect you to relevant openings through our network'],
    ['Intern, learn and grow', 'Engage in real work, gain mentorship, and finish with new skills, experience, and a certificate.'],
  ],
  whoTitle: 'Who is it for?',
  who: [
    'Undergraduate and postgraduate students',
    'Recent graduates exploring work experience',
    'Students looking for remote, hybrid or offsite options',
    'First-time interns or those switching domains',
  ],
  partners: ['We collaborate with a wide range of esteemed companies to provide you with high-quality internship placements.', 'Check back soon for a full list of our partner companies.'],
  whyTitle: 'Why Choose NexCon Internships?',
  why: [['Dual-track', 'Two pathways'], ['Real experience'], ['End-to-end support']],
  whyClose: 'Whether you want to build your skills or land your first internship, NexCon is your trusted partner.',
  close: 'Apply today or book a free call with our team.',
};

// Youth opportunities page (/services/youth-opportunities). Wording exactly as sent for this page (Dec 21 2026).
// Photos: public/images/youth-opportunities/udaan-1 … udaan-6 (see the README there).
export const youth = {
  title: 'YOUTH OPPORTUNITIES',
  impactTitle: 'Youth Impact Opportunities',
  impact: [['Community Impact'], ['Build Your Portfolio'], ['Featured Programs']],
  diplomatsTitle: 'Young Diplomats Program',
  diplomats: [
    'The NexCon x Kalpataru - Young Diplomats Program is a collaborative initiative designed to cultivate diplomatic skills, global awareness, and leadership qualities among young participants. It merges NexCon’s expertise in career and technical education with Kalpataru’s mission to foster social impact and sustainable development, creating a unique program that equips youth with critical skills for global engagement.',
    'We have taught 20+ kids from the ages 9-14 since September 2024, taking special camps as well. We conduct classes for 2 hours every Saturday for two batches: juniors and seniors. We aim to continue with this skill development initiative and are currently looking for more facilitator volunteers.',
  ],
  // Figures lifted from the paragraph above, shown as a strip under it.
  facts: [['20+', 'kids'], ['9-14', 'ages'], ['2 hours', 'every Saturday'], ['September 2024', 'since']],
  udaanTitle: 'Udaan',
  udaan: 'We plan to conduct career awareness workshops in both private and public schools to promote career literacy and broaden students\' understanding of the diverse opportunities and pathways available to them. In today’s fast-paced, competitive world, it is essential for younger generations to continuously learn and upskill to thrive. Being well-informed is perhaps the greatest asset they can have in pursuing their dreams and aspirations, and these workshops are designed to empower them with the knowledge they need to navigate their future confidently.',
  udaanPhotos: ['udaan-1', 'udaan-2', 'udaan-3', 'udaan-4', 'udaan-5', 'udaan-6'],
  eligibilityTitle: 'Eligibility & Compliance',
  eligibility: [['Clear Guidelines'], ['Apply with Confidence'], ['Pricing']],
};
