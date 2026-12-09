/**
 * ============================================================================
 * PORTFOLIO DATA — edit everything here, no need to touch script.js
 * ============================================================================
 * Only verified information is included. Fields left empty ('' / null / [])
 * are simply hidden on the page.
 *
 * Project images live in ./assets/projects/<id>.webp (CVastra AI is still a placeholder).
 * To replace one: upload your image with the SAME file name AND bump the number after
 * `?v=` in its `image` line (vercel.json caches images for a year, so a new number is what
 * makes visitors see the new picture).
 */

const SITE_CONFIG = {
  name: 'Muthupriyan',
  email: 'smuthupriyan020108@gmail.com',
  phone: '+91 8122510871',
  whatsapp: 'https://wa.me/918122510871',
  github: 'https://github.com/muthupriyan-dev',
  linkedin: 'https://www.linkedin.com/in/muthupriyan-s-b76698377',

  // Resume: put your PDF at this path (repo root). The buttons stay disabled until the file exists.
  resumeUrl: './Muthupriyan-Resume.pdf',

  // Contact form: paste a Formspree (or similar) endpoint, e.g. 'https://formspree.io/f/xxxxxxx'.
  // While empty, the form opens the visitor's email app instead and says so honestly.
  formEndpoint: '',
};

const PROJECT_STATUS = {
  live: 'Live',
  testing: 'In development & testing',
  source: 'Source available',
};

/* ---------------------------------------------------------------------------
   FEATURED PROJECTS (each one also gets a case-study view)
   --------------------------------------------------------------------------- */
const FEATURED_PROJECTS = [
  {
    id: 'disciplinex',
    name: 'DisciplineX',
    category: 'Android App',
    status: 'testing',
    statusNote:
      'Still in development. Debug builds are tested on real phones (including friends’ phones); it is not published on the Play Store.',
    image: './assets/projects/disciplinex.webp?v=2',
    imageAlt: 'DisciplineX Android app banner: alarm-based workout challenges with camera rep counting and app lock',
    summary:
      'Native Android app that rings an alarm and keeps your phone locked until you finish a camera-counted workout.',
    problem:
      'Skipping a morning workout is easy when nothing stops you. DisciplineX makes skipping harder by locking distracting apps until the challenge is done.',
    features: [
      'Multiple alarms, each with its own repeat, exercise and reps/minutes target',
      'Camera-based rep counting for push-ups, squats and jumping jacks (ML Kit pose detection)',
      'Accessibility Service app-lock until the challenge is completed',
      'Streaks, plus a 24-hour lock when a challenge is missed',
      'Emergency unlock with a waiting time, English and Tamil language support',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'CameraX', 'ML Kit Pose Detection', 'Accessibility Service', 'AlarmManager', 'Codemagic'],
    contribution: 'Solo project: product ideas, native Android code, CI builds and on-device testing.',
    repoUrl: 'https://github.com/muthupriyan-dev/disciplinex-android',
    liveUrl: 'https://disciplinex-web.netlify.app/',
    liveLabel: 'Web Version',
    caseStudy: {
      overview:
        'DisciplineX is a native Android discipline app built with Kotlin and Jetpack Compose. An alarm rings, and the phone stays locked until the user finishes a challenge such as push-ups, squats or jumping jacks counted through the front camera.',
      why: 'I started with a web version of the idea, then rebuilt it as a native Android app so that alarms, the camera and app-locking could work the way a real phone app needs them to.',
      problem:
        'A normal alarm can simply be dismissed, and a workout can simply be skipped. There is no consequence and nothing that holds you to it.',
      solution:
        'The alarm opens a full-screen ring screen that leads straight into a challenge. While the challenge is pending, an Accessibility Service blocks other apps. Missing a challenge locks the phone for 24 hours and resets the streak.',
      workflow: [
        'Onboarding: wake time, challenge and permissions',
        'AlarmManager schedules the alarm; a foreground service plays sound and vibration',
        'Full-screen ring screen opens the challenge',
        'Camera + ML Kit pose detection counts reps',
        'Challenge done: apps unlock and the streak grows. Missed: 24-hour lock',
      ],
      challenges: [
        'Phone manufacturers’ battery optimizers killed the ring screen, so sound and vibration moved into a foreground service.',
        'Android blocks background activity launches, so the alarm uses a full-screen intent notification.',
        'Rep counting needed tuning: thresholds that were too strict ignored real push-ups, and loose ones could be cheated.',
      ],
      learned: [
        'Building and testing a native Android app, including CI builds through Codemagic.',
        'Working with Android system limits: alarms, services, permissions and OEM behaviour.',
        'Real-device testing finds problems an emulator never shows.',
      ],
    },
  },
  {
    id: 'cvastra-ai',
    name: 'CVastra AI',
    category: 'AI Web App',
    status: 'live',
    image: './assets/projects/cvastra-ai.webp?v=2',
    imageAlt: 'CVastra AI preview (temporary placeholder image)',
    summary:
      'Full-stack resume analyzer that sends a resume to the Gemini API and returns structured scores with feedback.',
    problem: 'Job seekers rarely know how strong their resume is or what to fix first.',
    features: [
      'Resume analysis through the Gemini API',
      'Structured scoring across 7 dimensions',
      'Feedback on how to improve the resume',
      'Node.js + Express backend, separate web frontend',
    ],
    tech: ['Node.js', 'Express', 'Gemini API', 'JavaScript', 'Render', 'Netlify'],
    contribution: 'Built the whole project: frontend, backend, Gemini prompt design, tests and deployment.',
    repoUrl: 'https://github.com/muthupriyan-dev/cvastra-ai',
    liveUrl: 'https://poetic-bonbon-f18691.netlify.app/',
    caseStudy: {
      overview:
        'CVastra AI is a full-stack resume analyzer. The frontend (vanilla JavaScript, hosted on Netlify) sends the resume to a Node.js + Express backend (hosted on Render), which asks the Gemini API for structured scores and improvement feedback.',
      why: 'I used it as the project for my NSDC Junior Full Stack Developer internship, where each week’s task (architecture, frontend, backend, integration, testing, deployment) was applied to this app.',
      problem: 'A resume is usually judged in seconds, but candidates get little concrete feedback on it.',
      solution:
        'A structured Gemini prompt returns seven scoring dimensions as data, so the interface can show clear scores and suggestions instead of one long paragraph of text.',
      workflow: [
        'User submits a resume in the web frontend',
        'Express backend validates the request and calls the Gemini API',
        'Gemini returns structured scores and feedback',
        'Frontend shows the results',
      ],
      challenges: [
        'A Gemini model was deprecated, and the model name had to be updated.',
        'CDN library version issues had to be debugged during deployment.',
        'In the internship testing week, 82 tests were run (Node’s built-in test runner and Playwright) and 5 bugs were found, including a router wiring error that returned a 500.',
      ],
      learned: [
        'Designing prompts that return structured, parseable output.',
        'Testing, documenting and deploying a full-stack app end to end.',
        'Measuring performance honestly: one change gave a 1.57x speedup (a regex-based escapeHTML replacement).',
      ],
    },
  },
  {
    id: 'telegram-ai-bot',
    name: 'Telegram AI Bot',
    category: 'Bot & Automation',
    status: 'live',
    image: './assets/projects/telegram-ai-bot.webp?v=2',
    imageAlt: 'Telegram AI Bot banner showing the Muthu Helper Bot menu inside Telegram',
    summary:
      'Telegram assistant that replies on my behalf when I am away, with memory, live web search and multi-provider AI fallback.',
    problem: 'Messages pile up when I am away, and a single AI provider can fail or hit rate limits.',
    features: [
      'Per-chat memory with long-term fact extraction',
      'Live web search for current facts (Tavily)',
      'Automatic fallback across 7 AI providers',
      'Owner commands, daily summary and Firestore persistence',
    ],
    tech: ['Node.js', 'Gemini', 'Groq', 'OpenRouter', 'Tavily', 'Firestore', 'Render'],
    contribution: 'Designed and built it from scratch, then kept extending it: fallback chain, memory, search and fixes.',
    repoUrl: 'https://github.com/muthupriyan-dev/telegram-ai-bot',
    liveUrl: 'https://t.me/muthu_helper_bot',
    liveLabel: 'Open Bot',
    caseStudy: {
      overview:
        'A Node.js Telegram bot that acts as my assistant while I am away. It replies using AI, remembers each contact, can search the web for current information, and stays online by falling back across several AI providers.',
      why: 'I wanted an assistant that could answer messages on my behalf without giving random or outdated replies.',
      problem:
        'Free AI providers hit rate limits or fail, and a bot that goes silent is not useful. Replies also need context about who is talking.',
      solution:
        'A provider fallback chain tries the next AI provider when one fails. Firestore stores history and facts per contact, and Tavily web search adds current information.',
      workflow: [
        'Telegram message arrives at the Node.js bot (hosted on Render)',
        'Bot loads the contact’s memory from Firestore',
        'AI provider chain generates the reply (next provider on failure)',
        'Reply is sent; useful facts are saved for later',
      ],
      challenges: [
        'Gemini rejected consecutive same-role turns, which needed a conversation alternation fix.',
        'Date/time injection, name capture and math answers needed fixing to become reliable.',
      ],
      learned: [
        'Designing for failure: fallback chains and keep-alive pings.',
        'Using Firestore for per-user memory.',
        'Integrating several AI and search APIs behind one interface.',
      ],
    },
  },
  {
    id: 'cinepick-ai',
    name: 'CinePick AI',
    category: 'Web App',
    status: 'live',
    image: './assets/projects/cinepick-ai.webp?v=2',
    imageAlt: 'CinePick AI banner: AI-powered movie recommendations with filters and watchlist',
    summary:
      'Movie recommendation app with picks by language, genre and mood, a “Surprise Me” spin wheel and a watchlist. No login needed.',
    problem: 'Choosing what to watch takes longer than watching it.',
    features: [
      'Picks by language, genre and mood',
      'Genre-locked “Surprise Me” spin wheel',
      'Trending movies, rated movies tab and watchlist',
      'Dark / light theme, no login',
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'TMDb API', 'Netlify'],
    contribution: 'Designed and built the whole app, including the spin-wheel logic and TMDb integration.',
    repoUrl: 'https://github.com/muthupriyan-dev/cinepick-ai',
    liveUrl: 'https://cinepickai.netlify.app/',
    caseStudy: {
      overview:
        'CinePick AI is a single-page movie recommendation app that uses the TMDb API. Visitors choose a language, genre or mood, or spin a wheel, and get movie suggestions without creating an account.',
      why: 'I wanted a fast way to decide on a movie that feels fun to use, in the languages I actually watch.',
      problem: 'Endless catalogues make it hard to pick one movie, and most recommendation sites ask for a login first.',
      solution:
        'Colourful language, genre and mood cards plus a spin wheel narrow the choice quickly. Data comes live from TMDb, and the app needs no sign-up.',
      workflow: [
        'Visitor picks a language, genre or mood (or spins the wheel)',
        'App queries the TMDb API with those filters',
        'Results are shown; the visitor can save to the watchlist or rate',
      ],
      challenges: [
        'The spin wheel once landed visually on one genre while the code picked another. This was fixed by detecting the landing segment from the DOM geometry.',
        'Repeated suggestions were reduced with a rolling 100-movie history.',
      ],
      learned: [
        'Working with a third-party API and its limits.',
        'Making the UI match the underlying logic exactly.',
        'Building a polished single-file app without a framework.',
      ],
    },
  },
  {
    id: 'moi-note',
    name: 'Moi Note',
    category: 'PWA',
    status: 'live',
    image: './assets/projects/moi-note.webp?v=2',
    imageAlt: 'Moi Note banner: Tamil gift and finance tracking PWA shown on a phone',
    summary:
      'Tamil-friendly Progressive Web App for recording and searching Moi (gift) contributions at family functions.',
    problem: 'Moi records kept on paper are easy to lose and hard to search later.',
    features: [
      'Sign-in with Firebase Authentication',
      'Add, edit, delete and search entries, with Tamil autocomplete',
      'Family group join codes',
      'Excel / PDF export and installable on a phone',
    ],
    tech: ['JavaScript', 'Firebase Auth', 'Firestore', 'Service Worker', 'Netlify'],
    contribution: 'Built the app end to end: Firebase migration, UI redesigns and PWA setup.',
    repoUrl: 'https://github.com/muthupriyan-dev/moi-note',
    liveUrl: 'https://moi-note.netlify.app/',
    caseStudy: {
      overview:
        'Moi Note is a Tamil-friendly PWA for recording Moi (gift) contributions, for example at a family wedding. Entries are stored in Firebase Firestore, and the app installs on a phone like a native app.',
      why: 'It started from a real family need: keeping a clear, searchable record of who gave what at a family function.',
      problem: 'Paper notebooks get damaged or lost, and finding one name in them takes time.',
      solution:
        'A mobile-first PWA with Tamil text support, cloud storage and quick search, so records stay safe and are easy to export.',
      workflow: [
        'User signs in with Firebase Authentication',
        'Entries are added or edited and saved to Firestore',
        'Search and filters find a person quickly',
        'Records can be exported to Excel or PDF',
      ],
      challenges: [
        'Moving from local IndexedDB storage to Firebase required rethinking the data structure.',
        'Icon and favicon path bugs in manifest.json and the service worker had to be fixed before the app would install properly on Android.',
      ],
      learned: [
        'Building and shipping a PWA, including the manifest and service worker.',
        'Handling cloud data, authentication and re-authentication before delete.',
        'Designing for Tamil-language users.',
      ],
    },
  },
  {
    id: 'auto-answer',
    name: 'Gemini Forms Assistant',
    category: 'Chrome Extension',
    status: 'source',
    statusNote: 'Open-source Chrome extension with a Node.js backend. Source code is on GitHub.',
    image: './assets/projects/auto-answer.webp?v=2',
    imageAlt: 'Gemini Forms Assistant Chrome extension settings panel next to an auto-filled Google Form',
    summary:
      'Chrome extension with an Express backend that uses Gemini to help answer Google Forms. It never submits the form for you.',
    problem: 'Filling long Google Forms by hand is slow and repetitive.',
    features: [
      'Content script reads the form questions',
      'Express backend calls Gemini for answers',
      'The form is never submitted automatically',
      'The API key stays on the backend, not in the extension',
    ],
    tech: ['Chrome Extension MV3', 'JavaScript', 'Node.js', 'Express', 'Gemini API', 'Render'],
    contribution: 'Built the extension and the backend, and designed the safety rules (no auto-submit, key on server).',
    repoUrl: 'https://github.com/muthupriyan-dev/Auto-answer',
    liveUrl: null,
    caseStudy: {
      overview:
        'A Chrome Manifest V3 extension (content script) paired with a small Node.js + Express server (gemini.js) that asks Gemini for answers to Google Forms questions.',
      why: 'Long forms are repetitive, and I wanted to see how an AI assistant could help inside the browser safely.',
      problem: 'Manually reading and answering many form questions takes time, and a careless tool could submit wrong data.',
      solution:
        'The extension reads the questions and the backend returns answers from Gemini. The user stays in control: the form is never submitted automatically, and the Gemini key never leaves the server.',
      workflow: [
        'Extension content script reads the questions on the form',
        'Questions are sent to the Express backend',
        'Backend calls the Gemini API and returns answers',
        'Answers are filled in; the user reviews and clicks Submit manually',
      ],
      challenges: [
        'Keeping the API key off the client required routing every request through the backend.',
        'Detecting only the questions currently visible on the page (IntersectionObserver) is still being improved.',
      ],
      learned: [
        'Chrome extension architecture (Manifest V3 content scripts).',
        'Designing safe automation that keeps the user in control.',
        'Keeping secrets on the server side.',
      ],
    },
  },
];

/* ---------------------------------------------------------------------------
   OTHER PROJECTS (compact cards)
   --------------------------------------------------------------------------- */
const OTHER_PROJECTS = [
  {
    id: 'connectx',
    name: 'ConnectX',
    category: 'Real-time Web App',
    description: 'Anonymous real-time video chat platform built on WebRTC.',
    tech: ['WebRTC', 'Socket.IO', 'Node.js', 'Render'],
    liveUrl: 'https://atti-app.onrender.com/',
    repoUrl: null,
  },
  {
    id: 'smart-attendance',
    name: 'SmartAttend',
    category: 'Web App',
    description:
      'Attendance system with a student portal and a teacher dashboard. Attendance is only allowed inside a set time window, with history, streaks and percentage tracking.',
    tech: ['JavaScript', 'Firebase Auth', 'Realtime Database', 'GitHub Pages'],
    liveUrl: 'https://muthupriyan-dev.github.io/smart-attendance/attendance-system.html',
    repoUrl: 'https://github.com/muthupriyan-dev/smart-attendance',
  },
  {
    id: 'passguard-ultimate',
    name: 'PassGuard Ultimate',
    category: 'Security Tool',
    description:
      'Password generator, strength checker and breach checker. The leak check uses Have I Been Pwned with k-anonymity, so only the first 5 characters of the SHA-1 hash leave the browser.',
    tech: ['JavaScript', 'HIBP API', 'SHA-1', 'GitHub Pages'],
    liveUrl: 'https://muthupriyan-dev.github.io/passguard_ultimate/',
    repoUrl: 'https://github.com/muthupriyan-dev/passguard_ultimate',
  },
  {
    id: 'phishguard',
    name: 'PhishGuard',
    category: 'Security Tool',
    description:
      'Browser-based tool that analyzes a pasted URL and shows a security assessment with safety recommendations, to build phishing awareness.',
    tech: ['JavaScript', 'HTML', 'CSS', 'GitHub Pages'],
    liveUrl: 'https://muthupriyan-dev.github.io/phishguard/Phishguard-AI-Pro.html',
    repoUrl: 'https://github.com/muthupriyan-dev/phishguard',
  },
  {
    id: 'kilimind',
    name: 'KiliMind',
    category: 'Cultural Web App',
    description:
      'Tamil-language parrot fortune-telling app inspired by “kili josiyam”, with a kolam, gopuram and diya inspired interface that works on mobile.',
    tech: ['JavaScript', 'HTML', 'CSS', 'GitHub Pages'],
    liveUrl: 'https://muthupriyan-dev.github.io/Kilimind/kilimind.html',
    repoUrl: 'https://github.com/muthupriyan-dev/Kilimind',
  },
];

/* ---------------------------------------------------------------------------
   ABOUT, SKILLS, EDUCATION, EXPERIENCE
   --------------------------------------------------------------------------- */
const ABOUT_PARAGRAPHS = [
  'I’m Muthupriyan, a Computer Science student who builds practical digital products. I like taking an idea from a rough sketch to something people can actually open, install or message.',
  'Most of my work sits across full-stack web development, AI integrations and Android. I build and test everything myself, often entirely from my phone, using GitHub, Render, Netlify and cloud builds.',
];

const INTERESTS = [
  { icon: 'layers', title: 'Full Stack Development', text: 'Web apps from responsive interface to server logic and database.' },
  { icon: 'sparkles', title: 'Artificial Intelligence', text: 'Adding LLM providers and on-device ML into useful products.' },
  { icon: 'phone', title: 'Android Development', text: 'Native Kotlin and Jetpack Compose apps that use the camera, alarms and system services.' },
  { icon: 'workflow', title: 'Useful Digital Products', text: 'Tools for real needs: a family gift ledger, a movie picker, a workout lock.' },
  { icon: 'target', title: 'Real-world Problems', text: 'Starting from a real problem and testing the result on real devices.' },
];

const SKILL_GROUPS = [
  { category: 'Full Stack Development', icon: 'layers', skills: ['JavaScript', 'Node.js', 'Express', 'Firebase', 'Socket.IO', 'WebRTC', 'PWA'] },
  { category: 'Frontend Development', icon: 'layout', skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Tailwind CSS', 'Chart.js'] },
  { category: 'Backend & Database', icon: 'database', skills: ['Node.js', 'Express', 'Python', 'Django', 'Firestore', 'Realtime Database', 'MongoDB', 'PostgreSQL'] },
  { category: 'AI & API Integration', icon: 'cpu', skills: ['Gemini API', 'Groq', 'OpenRouter', 'Hugging Face', 'Cohere', 'Tavily', 'TMDb API', 'Telegram Bot API'] },
  { category: 'Android Development', icon: 'phone', skills: ['Kotlin', 'Jetpack Compose', 'CameraX', 'ML Kit', 'Accessibility Service', 'AlarmManager'] },
  { category: 'Developer Tools', icon: 'wrench', skills: ['Git', 'GitHub', 'Render', 'Netlify', 'Vercel', 'Codemagic', 'VS Code', 'Termux'] },
];

const EDUCATION = {
  degree: 'B.E. Computer Science and Engineering',
  institution: 'KVCET',
  status: 'Currently pursuing',
  // Add verified details below when you want them shown (graduation year, CGPA, achievements...).
  coursework: ['Data Structures'],
  achievements: [],
};

const EXPERIENCE = [
  {
    type: 'Internship',
    title: 'Junior Full Stack Developer Intern',
    org: 'NSDC',
    period: '25 Jul 2026 – 05 Sep 2026 · 6 weeks',
    points: [
      'Weekly tasks covered architecture, frontend, backend API, integration, testing and deployment documentation.',
      'Applied every task to CVastra AI, my own full-stack project.',
      'Testing week: 82 tests run and 5 bugs found and documented.',
    ],
  },
  {
    type: 'Personal projects',
    title: 'Independent product development',
    org: 'Self-driven',
    period: 'Ongoing',
    points: [
      'Designed, built, deployed and tested 11+ projects: AI web apps, a Telegram bot, a Chrome extension, a PWA and a native Android app.',
      'Develops entirely from a phone using the GitHub web interface, Render, Netlify and Codemagic cloud builds.',
    ],
  },
];
