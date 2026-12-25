type Span = string | [text: string, ...marks: string[]]

const paragraph = (key: string, ...spans: Span[]) => ({
  _type: 'block',
  _key: key,
  style: 'normal',
  markDefs: [],
  children: spans.map((span, i) => {
    const [text, ...marks] = typeof span === 'string' ? [span] : span
    return {_type: 'span', _key: `${key}s${i}`, text, marks}
  }),
})

const DEFAULT_DESCRIPTION = 'The Lokédex - A Pokémon-themed developer portfolio'

/** The text that was hardcoded in the site, copied word for word. */
export const siteContent: {_id: string; _type: string; [field: string]: unknown}[] = [
  {
    _id: 'profile',
    _type: 'profile',
    name: 'Logan Ravinuthala',
    tagline: 'Honors Computer Engineering & Computer Science, Northeastern University.',
    school: 'Northeastern University',
    major: 'Computer Engineering & Computer Science',
    degree: 'BSCmpE Computer Engineering & Computer Science (Honors)',
    graduation: 'May 2027',
    gpa: '3.9',
    extraStats: [{_key: 'level', label: 'LEVEL', value: '100'}],
    email: 'loganravin4@gmail.com',
    github: 'https://github.com/loganravin4',
    linkedin: 'https://www.linkedin.com/in/logan-ravinuthala/',
  },
  {
    _id: 'homePage',
    _type: 'homePage',
    titles: [
      'Full-Stack Developer',
      'Backend Engineer',
      'Software Engineer',
      'Technical Lead',
      'Embedded Software Engineer',
      'AI Engineer',
      'Data Engineer',
      'Pokémon Trainer',
      'Mario Kart Speedrunner',
      "The Weeknd's Biggest Fan",
      'BTS Army',
      'Gym Rat',
      'Cheese Pizza Lover',
      'Technical Problem Solver',
      'GOAT',
      'Karaoke Machine',
      'Project-Based Learner',
      'Nintendo Fanatic',
      'Your Next Partner',
    ],
    welcome: [
      paragraph(
        'welcome1',
        'Welcome to the ',
        ['LOKÉDEX', 'pixel', 'red'],
        '. Get it? My name is ',
        ['Logan', 'strong'],
        ', I love ',
        ['Pokémon', 'strong'],
        ', and this is my take on the ',
        ['Pokédex', 'strong', 'red'],
        ": a collection of projects, experiences, and skills I've caught and trained. Gotta code 'em all!",
      ),
    ],
    techStackBlurb: "Technologies I've caught and trained.",
    techStack: [
      ['TypeScript', 'electric'],
      ['React', 'water'],
      ['Node.js', 'fire'],
      ['Python', 'grass'],
      ['SQL', 'psychic'],
      ['Java', 'dragon'],
      ['C/C++', 'steel'],
      ['AWS', 'ghost'],
      ['Docker', 'fairy'],
      ['Astro', 'ice'],
      ['Git', 'fighting'],
      ['Linux', 'rock'],
    ].map(([name, type], i) => ({_key: `tech${i}`, name, type})),
    projectsBlurb: 'The Elite Four of my portfolio.',
    bio: [
      paragraph(
        'bio1',
        "Hey! I'm Logan, an Honors Computer Engineering and Computer Science student at Northeastern University.",
      ),
      paragraph(
        'bio2',
        "I'm an incoming Software Engineer Co-op at MORSE Corp, where I'll be contributing to the best-in-class technical solutions for difficult multidisciplinary problems in the U.S. national security ecosystem. I'm also a Member of Technical Staff at CampusGTM, a Full-stack AI SaaS for campus ambassador programs.",
      ),
      paragraph(
        'bio3',
        "I've previously worked as a Software Engineer at NExT Consulting, both as a co-op and part-time. I contributed to building innovative software solutions for external clients, including an AI Chief-of-Staff and a data analytics platform. I also served as a Teaching Assistant for Introduction to Databases (CS3200) and Fundamentals of Computer Science (CS2500).",
      ),
      paragraph(
        'bio4',
        'On campus, I serve as a Software Engineer at Generate Product Development Studio and the Head of Digital Innovation at the Student Government Association.',
      ),
      paragraph(
        'bio5',
        "When I'm not coding, you'll find me weightlifting, going on long walks with no destination, gaming on Mario Kart or Pokémon, or vibing with my 76,533 minutes on Spotify (will almost ALWAYS be either The Weeknd or BTS).",
      ),
    ],
  },
  {
    _id: 'pageCopy',
    _type: 'pageCopy',
    home: {
      title: "Logan's Lokédex - Gotta Code 'Em All!",
      description: DEFAULT_DESCRIPTION,
    },
    projects: {
      title: "Complete Lokédex - Logan's Portfolio",
      description: DEFAULT_DESCRIPTION,
      blurb: "Every project I've caught and trained. Filter by type below.",
    },
    experience: {
      title: "Gym Badges - Logan's Lokédex",
      description: DEFAULT_DESCRIPTION,
      blurb: 'My professional journey through different teams and organizations.',
      workBlurb: 'Co-ops, internships, and paid roles',
      campusBlurb: 'Student orgs, studios, and clubs at Northeastern',
    },
    contact: {
      title: "Contact - Logan's Lokédex",
      description: DEFAULT_DESCRIPTION,
      blurb: 'Interested in working together? Open a link and send a message.',
      successMessage: "Thanks for reaching out! I'll get back to you as soon as possible.",
    },
    spotify: {
      offlineNote: '(will almost ALWAYS be The Weeknd)',
      topArtistFallback: 'The Weeknd, probably',
    },
  },
]
