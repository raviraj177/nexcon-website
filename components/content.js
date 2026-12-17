// All homepage wording lives here, so it can be edited without touching the layout.
export const nav = [
  ['About', '#about'], ['Services', '#services'], ['Case studies', '#cases'],
  ['Testimonials', '#testimonials'], ['Contact', '#contact'],
];

export const stages = [
  { n: '01', name: 'Discover', line: 'Understand yourself.',
    items: ['Career identification', 'Psychometrics', 'Counselling', 'Career exploration'] },
  { n: '02', name: 'Experience', line: 'Try before you decide.',
    items: ['Immersion programs', 'Founder mentorship', 'Job shadowing', 'Industry exposure'] },
  { n: '03', name: 'Build', line: 'Turn curiosity into capability.',
    items: ['Capstone projects', 'Research', 'Leadership', 'Portfolio development', 'Profile building'] },
  { n: '04', name: 'Apply', line: 'Take the next step.',
    items: ['University strategy', 'Applications', 'Essays', 'SAT / ACT / IELTS', 'Interviews'] },
];

export const stats = [['3000+', 'Occupations'], ['250+', 'Career options'], ['79+', 'Career pathways']];

export const why = ['Process-driven', 'Authentic career guidance', 'Personalised career support', 'Emotional readiness', 'Career satisfaction'];

// PLACEHOLDERS: replace with real case studies before launch.
export const cases = [1, 2, 3].map((i) => ({
  title: `Case study ${i}`,
  text: 'Placeholder. Add the student’s starting point, what we did together, and where they got to.',
}));

// Opening sentences of testimonials on the current site. Check wording before launch.
export const testimonials = [
  { quote: 'Nexcon provided an incredibly enriching internship experience, offering hands-on learning and valuable industry exposure.', name: 'Rishi Gupta' },
  { quote: 'Thank you so much Vedika.. this step one was so insightful and elaborate.', name: 'Dr Palavi Kadam' },
];

export const email = 'nexcon.co.in@gmail.com';
