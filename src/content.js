/**
 * Portfolio content for the Parthiv Service Portal.
 * Only verified source material is included. Unknown dates, outcomes and status
 * values stay null rather than being inferred.
 *
 * @typedef {'Live'|'Prototype'|'In progress'|'Paused'|'Study'} BuildStatus
 * @typedef {{problem: string|null, challenge: string|null, change: string|null, outcome: string|null}} Postmortem
 * @typedef {{id:string, slug:string, title:string, kind:string, status:BuildStatus|null, stack:string[], summary:string, postmortem:Postmortem, links:{label:string,url:string}[], dates:{start:string|null,end:string|null,period:string|null}, audienceEmphasis:string[]}} Build
 * @typedef {{id:string,slug:string,type:'Role'|'Education'|'Training',title:string,organisation:string,period:string,summary:string,shipped:string[],learned:string[],tools:string[]}} Change
 * @typedef {{name:string,group:string,usedIn:string[]}} Skill
 */

export const experience = [
  {
    period: 'NOV 2025 — PRESENT',
    role: 'Programmer',
    organisation: 'Tata Consultancy Services',
    detail: 'Network Operations · TMNA Project. Monitor network health, review alerts and incidents, coordinate with site teams and ISPs/vendors, and support troubleshooting, escalation and service restoration.',
    tags: ['NETWORK OPERATIONS', 'TMNA PROJECT']
  },
  {
    period: 'AUG 2025 — OCT 2025',
    role: 'Graduate Trainee',
    organisation: 'Tata Consultancy Services',
    detail: 'Graduate trainee role at TCS.',
    tags: ['GRADUATE TRAINING']
  },
  {
    period: 'MAY 2025 — AUG 2025',
    role: 'Software Development Trainer',
    organisation: 'Progressive Software Solutions & Training',
    detail: 'Worked as a software development trainer.',
    tags: ['SOFTWARE DEVELOPMENT', 'TRAINING']
  }
];

export const skills = {
  operations: [
    'ThousandEyes',
    'Cisco DNA Center (DNAC)',
    'Cisco vManage',
    'Datadog',
    'Nagios Core',
    'ServiceNow',
    'Liebert SiteScan Web',
    'EcoStruxure IT Data Center Expert',
    'Infoblox'
  ],
  engineering: [
    'C', 'C++', 'JavaScript', 'Python', 'PHP', 'HTML', 'CSS', 'React',
    'Node.js', 'NestJS', 'FastAPI', 'Django', 'Flutter', 'MERN stack',
    'MySQL', 'MongoDB', 'PostgreSQL', 'Supabase', 'Redis',
    'Git', 'VS Code', 'Android Studio', 'Linux administration',
    'Cybersecurity fundamentals', 'Cyber Security Analytics'
  ]
};

export const certifications = [
  'Cyber Security Analytics (CCSA)'
];

export const education = {
  degree: 'Bachelor of Computer Applications',
  institution: "St. Joseph's Academy of Higher Education & Research",
  period: '2022 — 2025',
  university: 'Mahatma Gandhi University'
};

// Keep this source list in its original order. Do not add or remove projects here.
export const projects = [
  {
    number: '01',
    title: 'VALO Community',
    kind: 'WEB APPLICATION',
    description: 'A community platform for discovering Kick and YouTube streamers.',
    stack: 'React · FastAPI · Supabase',
    status: 'PROJECT',
    href: 'https://github.com/Parthiv-Binish/valo-community'
  },
  {
    number: '02',
    title: 'Face Detection',
    kind: 'COMPUTER VISION',
    description: 'A computer-vision project exploring face detection and recognition.',
    stack: 'Python · OpenCV',
    status: 'PROJECT',
    href: 'https://github.com/Parthiv-Binish/Face-Detection'
  },
  {
    number: '03',
    title: 'Utharam Browser',
    kind: 'DESKTOP APPLICATION',
    description: 'A desktop browser project built with Python.',
    stack: 'Python',
    status: 'PROJECT',
    href: 'https://github.com/Parthiv-Binish/Utharam-Browser-PyBrowser-'
  },
  {
    number: '04',
    title: 'Kerala Solar — GreenGrid',
    kind: 'CASE STUDY / SOLAR',
    description: 'A study of the Kerala solar opportunity, including business context and technical considerations for a solar solutions platform.',
    stack: 'Research · Solution planning',
    status: 'STUDY',
    href: 'https://github.com/Parthiv-Binish/Kerala-Solar'
  },
  {
    number: '05',
    title: 'Chirackal Ayurveda Hospital & Pharmacy',
    kind: 'CASE STUDY / DIGITAL TRANSFORMATION',
    description: 'An early-stage discovery and planning study exploring digital transformation opportunities for a hospital and pharmacy.',
    stack: 'Discovery · Requirements · Planning',
    status: 'STUDY',
    href: 'https://github.com/Parthiv-Binish/Chirackal-Ayurveda-Hospital-Pharmacy-'
  }
];

export const interests = [
  'Network operations',
  'Data center operations',
  'Incident management',
  'Frontend development',
  'Backend APIs',
  'Databases and integrations'
];

export const contactLinks = [
  { label: 'GITHUB', href: 'https://github.com/Parthiv-Binish' },
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/parthiv-binish/' }
];

/** @type {Build[]} */
export const builds = projects.map((project, index) => ({
  id: `BLD-${String(index + 1).padStart(4, '0')}`,
  slug: [
    'valo-community',
    'face-detection',
    'utharam-browser',
    'kerala-solar-greengrid',
    'chirackal-ayurveda'
  ][index],
  title: project.title,
  kind: project.kind,
  status: index === 0 ? 'In progress' : project.status === 'STUDY' ? 'Study' : null,
  stack: project.stack.split(' · '),
  summary: project.description,
  // Details not present in the source portfolio intentionally remain null.
  postmortem: { problem: null, challenge: null, change: null, outcome: null },
  links: [{ label: 'Source repository', url: project.href }],
  dates: { start: null, end: null, period: null },
  audienceEmphasis: index === 0 ? ['client', 'developer'] : ['recruiter', 'developer']
}));

/** @type {Change[]} */
export const changes = [
  {
    id: 'CHG-0001',
    slug: 'tcs-programmer-network-operations',
    type: 'Role',
    title: 'Programmer · Network Operations',
    organisation: 'Tata Consultancy Services',
    period: experience[0].period,
    summary: experience[0].detail,
    shipped: [],
    learned: [],
    tools: []
  },
  {
    id: 'CHG-0002',
    slug: 'tcs-graduate-trainee',
    type: 'Role',
    title: 'Graduate Trainee',
    organisation: 'Tata Consultancy Services',
    period: experience[1].period,
    summary: experience[1].detail,
    shipped: [],
    learned: [],
    tools: []
  },
  {
    id: 'CHG-0003',
    slug: 'software-development-trainer',
    type: 'Training',
    title: 'Software Development Trainer',
    organisation: 'Progressive Software Solutions & Training',
    period: experience[2].period,
    summary: experience[2].detail,
    shipped: [],
    learned: [],
    tools: []
  },
  {
    id: 'CHG-0004',
    slug: 'bachelor-of-computer-applications',
    type: 'Education',
    title: education.degree,
    organisation: education.institution,
    period: education.period,
    summary: `${education.degree} · ${education.university}`,
    shipped: [],
    learned: [],
    tools: []
  },
  {
    id: 'CHG-0005',
    slug: 'cyber-security-analytics-certification',
    type: 'Training',
    title: certifications[0],
    organisation: 'Certification',
    period: '',
    summary: certifications[0],
    shipped: [],
    learned: [],
    tools: []
  }
];

const skillGroups = [
  { group: 'Monitoring', names: ['ThousandEyes', 'Datadog', 'Nagios Core', 'Liebert SiteScan Web', 'EcoStruxure IT Data Center Expert'] },
  { group: 'Network', names: ['Cisco DNA Center (DNAC)', 'Cisco vManage', 'Infoblox', 'ServiceNow', 'Cybersecurity fundamentals', 'Cyber Security Analytics'] },
  { group: 'Backend', names: ['C', 'C++', 'Python', 'PHP', 'Node.js', 'NestJS', 'FastAPI', 'Django', 'VS Code'] },
  { group: 'Frontend', names: ['JavaScript', 'HTML', 'CSS', 'React', 'Flutter', 'MERN stack', 'Android Studio'] },
  { group: 'Databases', names: ['MySQL', 'MongoDB', 'PostgreSQL', 'Supabase', 'Redis'] },
  { group: 'Cloud / Deploy', names: ['Git', 'Linux administration'] }
];

const allBuilds = builds;
export const skillItems = skillGroups.flatMap(({ group, names }) =>
  names.map(name => ({
    name,
    group,
    usedIn: allBuilds
      .filter(build => build.stack.some(item => item.toLowerCase() === name.toLowerCase()))
      .map(build => build.id)
  }))
);

// These three offerings were explicitly approved. Scope and deliverables are agreed
// with the requester; no turnaround, SLA or result is promised.
export const catalog = [
  {
    id: 'SRV-0001',
    slug: 'website-development',
    title: 'Website Development',
    description: 'Design and build a responsive website around your content, audience and goals.',
    deliverables: []
  },
  {
    id: 'SRV-0002',
    slug: 'full-stack-development',
    title: 'Full-stack Development',
    description: 'Build the frontend and backend parts of a web application, including its data layer.',
    deliverables: []
  },
  {
    id: 'SRV-0003',
    slug: 'api-development',
    title: 'API Development',
    description: 'Plan and implement backend APIs and integrations for web applications.',
    deliverables: []
  }
];

// No knowledge articles or verified "Now" update date were supplied yet.
export const knowledge = [];
export const now = { updated: null, focus: [] };
