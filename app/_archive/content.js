// Wording for the stored pages, exactly as it was when they were live. See README.md in this folder.
export const servicePages = [
  ['Internships', '/old/services/internships/'],
  ['Mentorship & counselling', '/old/services/mentorship/'],
  ['Job shadowing', '/old/services/job-shadowing/'],
  ['Youth opportunities', '/old/services/youth-opportunities/'],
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

export const services = [
  { photo: 'resume', art: 'resume', title: 'Resume creation (ATS-Friendly)', who: 'All age groups',
    text: 'ATS-optimized, professionally formatted resume with keyword-rich content' },
  { photo: 'internship', art: 'internship', href: '/old/services/internships/', title: 'Internship support', who: 'High school, undergraduate and postgraduate students',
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

// The Udaan entry that used to be fourth in `work` (Case studies page).
export const udaanWork = { tag: 'Coming next', title: 'Udaan',
    text: 'Planned career awareness workshops for students in private and public schools, broadening their understanding of career paths and building skills for the future.', tone: 'dusk' };

// Peer network, taken off Case studies and the home page's case study cards on Dec 26 2026.
export const peerNetworkCase = [
  { tag: 'Peer network', title: 'From students, for students',
    text: 'Students who have completed the college application process and now study at universities in India and abroad guide younger students one-on-one on applications, programme selection, career opportunities and university life.', tone: 'sand' },
];
export const peerNetwork = [
  'The Peer Network connects students who have completed the college application process and are currently studying at various universities or pursuing unique career paths with younger students who are exploring their options for studying abroad or within India.',
  'Through one-on-one interactions, it offers guidance on university applications, programme selection, career opportunities and navigating life at university. By bridging the gap between current students and aspiring applicants, it empowers younger generations to make informed decisions about their future education and career paths.',
];
