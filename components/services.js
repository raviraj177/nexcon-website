// Wording for the four core services and the Complete University Admissions Journey.
// The names and the `bullets` are exactly as Rishab sent them (Dec 26 2026): do not reword those.
// Photos go in public/images/<slug>/ under the `photo` names below (see PHOTOS.md).
import { stats } from './content';

export const offerings = [
  {
    slug: 'career-guidance', href: '/services/career-guidance/',
    title: 'Career Assessment & Guidance', hero: ['Career Assessment', '& Guidance'], tone: 'navy',
    brief: 'Start with what suits you. Assessments show your strengths, interests and personality, and a counsellor helps you turn them into a direction.',
    bullets: ['Psychometric assessments', 'Aptitude, interest and personality analysis', 'Career exploration and individual counselling'],
    phase: 'Career discovery',
    adds: 'You learn which fields suit you and why, so every later choice has a reason behind it.',
    intro: 'Choosing a stream, a degree or a career is easier once you can see yourself clearly. We begin with an assessment, explain what it says in plain language, and work through your options with you one to one.',
    blocks: [
      { type: 'cells', items: [
        { photo: 'assessment', icon: 'radar', title: 'Psychometric assessments', kicker: 'A structured look at how you think and what drives you',
          text: 'Our assessments are backed by 25+ years of industry expertise. They measure aptitude, interests and personality together, because a career that suits only one of the three rarely lasts. You finish with a report you can read, question and come back to.' },
        { photo: 'counselling', icon: 'chats', title: 'Individual counselling', kicker: 'A conversation about you, with your report on the table',
          text: 'You sit down one to one with a counsellor who has read your results. Together you test them against your marks, your circumstances and what you enjoy, talk through doubts, and agree on what to do next.' },
      ] },
      { type: 'slides', title: ['Three views', 'of you'], text: 'Aptitude, interest and personality analysis, read side by side.', items: [
        ['Aptitude', 'What comes to you with less effort than it takes other people. This is about potential, so it often shows strengths that school marks miss.', ['How you work with numbers, words and patterns', 'How you approach unfamiliar problems', 'Subjects and streams that play to those strengths'], 'puzzle'],
        ['Interest', 'What you would keep doing without being told to. Interest is what carries you through the hard years of any field.', ['The kinds of activity that hold your attention', 'Fields where those activities are the daily work', 'Hobbies worth taking more seriously'], 'heart'],
        ['Personality', 'How you prefer to work, decide and deal with people. Two people with the same ability can need very different workplaces.', ['Whether you do your best work alone or in a team', 'How much structure or freedom suits you', 'Roles and settings where you are likely to feel at home'], 'person'],
      ] },
      { type: 'steps', title: ['From question', 'to direction'], items: [
        ['Take the assessment', 'Complete your psychometric assessment. There is nothing to revise and no pass mark.', 'sheet'],
        ['Read your results', 'We take you through the report line by line and explain what each part means for you.', 'Clarity first'],
        ['Explore careers', 'You look into the fields that match, including ones you may never have heard of.', 'signpost'],
        ['Plan with a counsellor', 'You leave with a personalised career roadmap: subjects, skills and next steps.', 'Own your path'],
      ] },
      { type: 'feature', label: 'Career exploration', title: ['The world of work is', 'wider than it looks'], paras: [
        'Most students choose from the handful of careers they happen to know. We open that list up before we narrow it down.',
        'With your results as a guide, you look at what people in each field do all day, which subjects lead there, and how the options compare. By the end you have a short list you understand, and a reason for every name on it.',
      ], facts: [...stats.map((s) => [`${s.to}+`, s.label.toLowerCase()]), ['25+ years', 'of industry expertise behind the assessments']] },
      { type: 'who', items: [
        'Students choosing a stream or subjects',
        'Students deciding on a degree',
        'Undergraduates and postgraduates rethinking their direction',
        'Working professionals considering a change',
      ] },
      { type: 'why', title: ['What you', 'take away'], items: [
        ['A clear report', 'Your aptitude, interests and personality in one place', 'sheet'],
        ['A short list', 'Careers that fit, with the reasons', 'list'],
        ['A roadmap', 'The subjects, skills and steps that lead there', 'Own your path'],
      ] },
    ],
    cta: [['Find out what', 'suits you.'], 'Book a first conversation and we’ll explain how the assessment works.'],
  },
  {
    slug: 'profile-building', href: '/services/profile-building/',
    title: 'Profile Building', hero: ['Profile', 'Building'], tone: 'clay',
    brief: 'Do work that shows who you are. We help you find a thread that is yours and build projects, research and leadership around it.',
    bullets: ['Extracurricular strategy and ideation', 'Research and capstone projects', 'Leadership initiatives', 'Portfolio development', 'Immersion programmes'],
    phase: 'Profile development',
    adds: 'You turn that direction into projects, research and leadership a university can see.',
    intro: 'A strong profile is a few things done with care, not a long list of certificates. We help you decide what is worth your time, get it done well, and present it so that someone who has never met you understands it.',
    blocks: [
      { type: 'slides', title: ['Five ways', 'to build'], text: 'Take one, or let them feed each other.', items: [
        ['Extracurricular strategy and ideation', 'We look at what you already do, what you care about and the time you have, then plan activities that belong together.', ['An honest review of your current activities', 'Ideas shaped around your interests and intended course', 'A plan that leaves room for school'], 'Grow daily'],
        ['Research and capstone projects', 'You take a question you are curious about and follow it to a finished piece of work, with guidance at each stage.', ['Choosing a question that is narrow enough to answer', 'Reading, method and structure', 'A paper, prototype or presentation at the end'], 'flask'],
        ['Leadership initiatives', 'Leadership is starting something and seeing it through. We help you spot a need around you and organise people to meet it.', ['Finding a cause or problem close to home', 'Planning, building a team and sharing the work', 'Recording what changed because of it'], 'Community Impact'],
        ['Portfolio development', 'Your best work, chosen and explained. For design and arts applicants it can decide the application; for everyone else it is proof.', ['Selecting pieces that show range and progress', 'Writing the story behind each one', 'Layout suited to what each course asks for'], 'Build Your Portfolio'],
        ['Immersion programmes', 'Time inside a field before you commit to it, so that your choice rests on experience.', ['Exposure to how a field works in practice', 'Conversations with people who do the job', 'Reflection you can draw on in essays and interviews'], 'Real experience'],
      ] },
      { type: 'steps', title: ['How a profile', 'takes shape'], items: [
        ['Find your thread', 'We start from your interests and goals and look for the idea that ties them together.', 'Clarity first'],
        ['Plan the year', 'You get a realistic calendar of activities that fits around exams.', 'Respect every hour'],
        ['Do the work', 'You build, research and lead, with regular check-ins to keep things moving.', 'Real experience'],
        ['Show it well', 'Everything comes together in a portfolio and an activity list you can use in applications.', 'Build Your Portfolio'],
      ] },
      { type: 'strip', title: ['Immersion', 'programmes'], text: 'Reading about a field tells you only so much. Immersion programmes put you close to the work: you watch, ask, try things yourself and find out whether the reality matches the idea you had. Whatever you decide afterwards, you decide it knowing more.', photos: [
        ['immersion-1', 'Inside the workplace'], ['immersion-2', 'Learning by doing'], ['immersion-3', 'Meeting professionals'], ['immersion-4', 'Working in teams'], ['immersion-5', 'Presenting ideas'],
      ] },
      { type: 'who', items: [
        'Students in Grades 8 to 12 planning ahead',
        'Applicants whose activities feel scattered',
        'Creative students who need a portfolio',
        'Undergraduates preparing for further study',
      ] },
      { type: 'why', title: ['What makes a', 'profile stand out'], items: [
        ['Curiosity', 'You went further than the syllabus asked', 'spark'],
        ['Commitment', 'You stayed with something long enough to get good at it', 'Grow daily'],
        ['Contribution', 'Someone else is better off because of what you did', 'Community Impact'],
      ] },
    ],
    cta: [['Build something', 'worth showing.'], 'Tell us what you’re curious about and we’ll help you find a first project.'],
  },
  {
    slug: 'communication-skills', href: '/services/communication-skills/',
    title: 'Communication & Skills Development', hero: ['Communication &', 'Skills Development'], tone: 'sand',
    brief: 'Learn to write, speak and present with confidence, and to use AI thoughtfully. Offered mainly through cohorts and seasonal workshops.',
    bullets: ['Academic and creative writing', 'Communication skills', 'Presentation and storytelling', 'AI literacy and practical AI skills'],
    phase: 'Communication and skills',
    adds: 'You learn to explain your ideas well, on paper, in a room and with the tools you’ll use at university.',
    intro: 'Good ideas need to be understood. These programmes help you put yours into words, share them with a room and work with the tools that are changing how people study and work.',
    blocks: [
      { type: 'slides', title: ['Four skills', 'you’ll keep using'], text: 'At school, at university and in every job after it.', items: [
        ['Academic and creative writing', 'Two kinds of writing that make each other better. One teaches you to argue clearly, the other to write in a voice that is yours.', ['Building an argument and supporting it with evidence', 'Stories, personal pieces and finding your voice', 'Drafting, feedback and rewriting'], 'pen'],
        ['Communication skills', 'Speaking so that people follow you, and listening so that you follow them. You practise in small, friendly settings first.', ['Speaking clearly and with confidence', 'Listening, asking good questions and discussing', 'Adjusting how you speak to the person in front of you'], 'chats'],
        ['Presentation and storytelling', 'How to hold a room. You learn to find the story in your material and leave out the rest.', ['Shaping a talk with a beginning, middle and end', 'Slides that support you instead of replacing you', 'Handling nerves and questions'], 'screen'],
        ['AI literacy and practical AI skills', 'What AI tools can do, where they go wrong and how to use them honestly in your work.', ['How these tools work, in plain language', 'Asking well and checking the answers', 'Using AI for study without letting it think for you'], 'spark'],
      ] },
      { type: 'cells', title: ['Two ways', 'to join'], items: [
        { photo: 'cohort', icon: 'Community Impact', title: 'Cohort-based programmes', kicker: 'Learn with a group that gets to know you',
          text: 'You move through the programme with the same group of students. You practise on each other, give and take feedback, and see your progress from one session to the next.' },
        { photo: 'workshop', icon: 'sun', title: 'Seasonal workshops', kicker: 'Focused sessions, particularly during summers',
          text: 'Workshops concentrate on one skill at a time and run mainly in the holidays, when you have the space to try something new without homework competing for it.' },
      ] },
      { type: 'feature', label: 'AI literacy', title: ['Use AI without', 'losing your voice'], paras: [
        'AI is already part of how people study and work. Knowing how to use it well is becoming as basic as knowing how to search.',
        'You learn what these tools are good at and where they make things up, how to give clear instructions, and how to check what comes back. We also talk about honesty: what counts as your own work, and why admissions essays should sound like you.',
      ], facts: [['Understand', 'what the tools can and can’t do'], ['Ask', 'with clear, specific instructions'], ['Check', 'every answer before you use it'], ['Own', 'the thinking and the final words']] },
      { type: 'steps', title: ['How you’ll', 'learn'], items: [
        ['See where you are', 'A short conversation about what you find easy and what you avoid.', 'Clarity first'],
        ['Join a group', 'We suggest the cohort or workshop that suits your age and goal.', 'Community Impact'],
        ['Practise out loud', 'You write, speak and present in most sessions, not just listen.', 'speech'],
        ['Share your work', 'You finish with a piece of work you are ready to show others.', 'screen'],
      ] },
      { type: 'who', items: [
        'Students who have ideas but struggle to put them on paper',
        'Anyone nervous about speaking in front of others',
        'Applicants getting ready for essays and interviews',
        'Students who want to use AI responsibly',
      ] },
    ],
    cta: [['Join the next', 'cohort.'], 'Ask us what’s coming up and which programme would suit you.'],
  },
  {
    slug: 'university-admissions', href: '/services/university-admissions/',
    title: 'University Admissions', hero: ['University', 'Admissions'], tone: 'navy',
    brief: 'From a sensible shortlist to a calm interview. We guide applications to universities in the US, UK, Singapore and India.',
    bullets: ['University and course shortlisting (US, UK, Singapore and India)', 'Application strategy', 'University essays and personal statements', 'SAT / ACT / IELTS preparation', 'Resume building', 'Interview preparation'],
    phase: 'University applications',
    adds: 'You bring it all together in a shortlist, essays, tests and interviews that tell one story.',
    intro: 'Applications have many moving parts, and each country does things its own way. We help you choose where to apply, plan the work so that deadlines don’t pile up, and make sure every part of the application sounds like the same person.',
    blocks: [
      { type: 'orbit', label: 'Where we guide applications', places: ['US', 'UK', 'Singapore', 'India'], lead: 'Four destinations, each with its own way of choosing students.',
        text: 'Some put the most weight on academic fit, others look closely at your activities and essays. We plan for the countries you choose so that you put your effort where it counts.' },
      { type: 'slides', title: ['Every part of', 'the application'], text: 'Six areas of support. Choose the ones you need.', items: [
        ['University and course shortlisting', 'A balanced list across the US, UK, Singapore and India, based on your profile, your budget and the kind of place where you’d be happy.', ['Comparing courses, not only university names', 'A mix of ambitious and safer choices', 'Entry requirements checked early'], 'cap'],
        ['Application strategy', 'Which routes to use, in what order, and what each university should learn about you.', ['Early, regular and rolling routes explained', 'A calendar of deadlines and documents', 'One clear story across every form'], 'signpost'],
        ['University essays and personal statements', 'Your words and your story, with an experienced reader beside you from first idea to final draft.', ['Brainstorming topics only you could write about', 'Structure and several rounds of feedback', 'Versions suited to each university’s questions'], 'pen'],
        ['SAT / ACT / IELTS preparation', 'We help you work out which tests you need, then prepare in a way that fits around school.', ['Choosing between the SAT and ACT', 'Practice under timed conditions', 'Work on the areas that cost you marks'], 'sheet'],
        ['Resume building', 'One clear page that shows what you’ve done and what came of it.', ['Choosing what to include and what to leave out', 'Describing results in plain, specific language', 'Clean formatting that is easy to scan'], 'Build your profile'],
        ['Interview preparation', 'Practice until talking about yourself feels natural.', ['Mock interviews with feedback', 'Common questions and how to think about them', 'Questions of your own to ask'], 'chats'],
      ] },
      { type: 'steps', title: ['How we work', 'through it'], items: [
        ['Shortlist', 'We agree on countries, courses and universities that fit you.', 'cap'],
        ['Plan', 'Tests, essays and documents go into one calendar, worked back from the deadlines.', 'Respect every hour'],
        ['Write and prepare', 'You draft, revise, practise and gather what each university asks for.', 'pen'],
        ['Apply and interview', 'We review everything before you submit, then get you ready for interviews.', 'Apply with Confidence'],
      ] },
      { type: 'who', title: ['Ready to', 'submit?'], items: [
        'A shortlist you can explain',
        'Test scores where they’re needed',
        'Essays that sound like you',
        'A resume that fits on a page',
        'Interview answers you’ve said out loud',
      ] },
      { type: 'why', title: ['Tests we', 'prepare you for'], items: [
        ['SAT', 'Reading, writing and maths, mainly for US applications', 'sheet'],
        ['ACT', 'An alternative to the SAT that suits some students better', 'Clear Guidelines'],
        ['IELTS', 'English listening, reading, writing and speaking', 'speech'],
      ] },
    ],
    cta: [['Let’s start with', 'your shortlist.'], 'Tell us which countries and courses you’re considering.'],
  },
];

export const complete = {
  title: ['Complete University', 'Admissions Journey'],
  text: 'All four services, joined into one comprehensive engagement. We stay with you from career discovery and profile development to university applications, so each stage builds on the last.',
  choice: [
    ['Choose individual services', 'Need help with one thing, such as essays or an assessment? Take that service on its own, whenever you need it.'],
    ['Take the complete journey', 'Prefer one plan and one team that knows you from the start? We bring all four together and pace them over your school years.'],
  ],
};
