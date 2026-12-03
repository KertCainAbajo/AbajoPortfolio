// "Ask my AI" for the intro. For now the answers come from the portfolio's own facts with simple keyword
// matching, so nothing leaves the browser. Everything goes through askMe(), which already returns a
// Promise: to use a real AI later, replace its body with a call to your own server endpoint (never put an
// API key in the website) and keep buildFacts() as the context you send along.

export function buildFacts(projects) {
  const web = projects.filter((p) => p.platform === 'web')
  const mobile = projects.filter((p) => p.platform === 'mobile')
  const newest = [...projects].sort((a, b) => b.number - a.number)
  return {
    name: 'Kert Cain Arvie P. Abajo',
    role: 'web and mobile developer',
    location: 'Davao City, Philippines',
    education: 'a BS in Information Technology from the University of the Immaculate Conception in Davao City (2023 – 2026)',
    leadership: 'legislative officer of the Society of Information Technology Education Students (2023 – 24) and auditor for the College of Computer Studies (2024 – 25)',
    email: 'kertabajo4@gmail.com',
    github: '@KertCainAbajo',
    stack: ['React', 'TypeScript', 'JavaScript', 'Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Flutter', 'Dart', 'Git', 'GitHub'],
    projects: { total: projects.length, web: web.length, mobile: mobile.length, live: projects.filter((p) => p.live).length },
    highlights: newest.slice(0, 4).map((p) => `${p.title} (${p.category.toLowerCase()})`),
    mobileApps: mobile.map((p) => p.title),
  }
}

const list = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`)

const TOPICS = [
  // Checked in order, so specific topics come before broad ones (e.g. "available for work" is about availability)
  { keys: ['available', 'hire', 'open', 'job', 'freelance', 'opportunit', 'intern'], answer: (f) => `Yes, he's open to work. He's based in ${f.location} and happy to talk. Use "Let's connect" or the Contact section.` },
  { keys: ['mobile', 'android', 'flutter', 'phone'], answer: (f) => `His mobile apps are ${list(f.mobileApps)}. He builds them with Flutter and Dart.` },
  { keys: ['stack', 'tech', 'tool', 'language', 'framework', 'skill'], answer: (f) => `His main tools are ${list(f.stack)}. React and Laravel for the web, Flutter for mobile.` },
  { keys: ['contact', 'email', 'reach', 'message', 'talk'], answer: (f) => `You can email him at ${f.email} or find him on GitHub as ${f.github}. The Contact section has a form too.` },
  { keys: ['study', 'school', 'degree', 'education', 'college', 'university', 'graduat'], answer: (f) => `He has ${f.education}.` },
  { keys: ['lead', 'officer', 'organi', 'council'], answer: (f) => `He served as ${f.leadership}.` },
  { keys: ['built', 'build', 'project', 'made', 'work', 'portfolio', 'app'], answer: (f) => `He has built ${f.projects.total} projects: ${f.projects.web} web apps and ${f.projects.mobile} mobile apps, ${f.projects.live} of them live. The newest are ${list(f.highlights)}. Scroll to Projects to try them.` },
  { keys: ['where', 'location', 'based', 'live', 'from'], answer: (f) => `He's based in ${f.location}.` },
  { keys: ['who', 'about', 'yourself', 'kert'], answer: (f) => `${f.name} is a ${f.role} from ${f.location}. He turns slow, paper-heavy processes into simple apps people like using.` },
]

export async function askMe(question, facts) {
  const q = question.toLowerCase()
  const topic = TOPICS.find((t) => t.keys.some((k) => q.includes(k)))
  return topic ? topic.answer(facts) : 'I can tell you about his projects, tech stack, education, leadership, or whether he\'s available. Try one of the questions below!'
}
