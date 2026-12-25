export const workshop = {
  title: 'LLM Agents Under Threat in Cyberspace',
  shortTitle: 'Agents Under Threat',
  status: 'AAAI-27 Workshop',
  date: 'February 23, 2027',
  location: 'Montréal, Canada',
  format: 'Full-day, in person',
  contact: 'llm-agents-under-threat@googlegroups.com',
  summary:
    'A focused forum for understanding how autonomous language-model agents fail under adversarial pressure—and how to build systems that remain reliable when inputs, tools, and collaborators cannot be trusted.',
};

export const researchQuestions = [
  {
    index: '01',
    title: 'What enters the agent?',
    text: 'How do prompt injection, poisoned observations, deceptive memory, and multimodal inputs redirect an agent before it ever acts?',
    tag: 'Input channels',
  },
  {
    index: '02',
    title: 'What can the agent reach?',
    text: 'How do tools, APIs, permissions, browsers, code execution, and external services turn language-model mistakes into consequential actions?',
    tag: 'Tool use',
  },
  {
    index: '03',
    title: 'Who can the agent trust?',
    text: 'How do coordination, delegation, identity, and communication failures propagate across multi-agent systems?',
    tag: 'Coordination',
  },
];

export const cfpTopics = [
  {
    number: '01',
    title: 'Direct and indirect prompt injection',
    text: 'Attacks that use user inputs, retrieved content, web pages, documents, messages, or other untrusted context to redirect agent behavior.',
  },
  {
    number: '02',
    title: 'Adversarial observations and context manipulation',
    text: 'Deceptive environmental feedback, context corruption, instruction conflicts, and attacks on an agent’s perception of its state or goals.',
  },
  {
    number: '03',
    title: 'Memory and retrieval poisoning',
    text: 'Persistent compromise through long-term memory, retrieval systems, knowledge bases, cached interactions, and cross-session state.',
  },
  {
    number: '04',
    title: 'Multimodal attacks against agents',
    text: 'Manipulation delivered through images, audio, video, interfaces, documents, and mixed-modality observations.',
  },
  {
    number: '05',
    title: 'Tool and privilege misuse',
    text: 'Exploitation of browsers, code execution, APIs, credentials, permissions, external services, and action-planning pipelines, including unauthorized actions and resource abuse.',
  },
  {
    number: '06',
    title: 'Multi-agent security',
    text: 'Compromised agents, trust and identity, adversarial coordination, collusion, delegation failures, and cascading failures in agent ecosystems.',
  },
  {
    number: '07',
    title: 'Secure agent architectures',
    text: 'Isolation, sandboxing, access control, least privilege, resource controls, safe tool interfaces, policy enforcement, capability control, and secure agent orchestration.',
  },
  {
    number: '08',
    title: 'Monitoring, provenance, and recovery',
    text: 'Runtime detection, audit trails, provenance tracking, incident response, rollback, recovery, and effective human oversight.',
  },
  {
    number: '09',
    title: 'Evaluation and benchmarking',
    text: 'Realistic threat models, adaptive red teaming, security, utility, availability, and performance metrics, datasets, reproducible benchmarks, and end-to-end agent evaluations.',
  },
  {
    number: '10',
    title: 'Responsible deployment and disclosure',
    text: 'Operational lessons, deployment safeguards, defense limitations, vulnerability coordination, and responsible disclosure practices.',
  },
];

export const importantDates = [
  { label: 'Submission deadline', value: 'November 27, 2026', note: '23:59 AoE · November 28, 20:59 JST · 19:59 Beijing · 06:59 Montréal (EST)' },
  { label: 'Format check and reviewer assignment', value: 'November 29, 2026', note: 'Completed by 23:59 AoE' },
  { label: 'Official review period', value: 'November 30 – December 13, 2026', note: 'Two full weeks · Anywhere on Earth' },
  { label: 'Borderline-paper third reviews and reviewer discussion', value: 'December 14, 2026', note: 'Internal review discussion · Anywhere on Earth' },
  { label: 'Program Chair decisions', value: 'December 15, 2026', note: 'Anywhere on Earth' },
  { label: 'Author notification', value: 'December 15, 2026', note: 'No later than December 16' },
  { label: 'Workshop', value: 'February 23, 2027', note: 'Full day · In person · Montréal' },
];

export const schedule = [
  { time: '09:00–09:45', title: 'Invited Talk: Sirisha Rambhatla', type: '45 min, including Q&A and transition' },
  { time: '09:45–10:30', title: 'Invited Talk', type: 'Speaker assignment to be announced' },
  { time: '10:30–11:00', title: 'Morning Break', type: 'Break' },
  { time: '11:00–11:45', title: 'Invited Talk: David Lie', type: '45 min, including Q&A and transition' },
  { time: '11:45–12:30', title: 'Invited Talk', type: 'Speaker assignment to be announced' },
  { time: '12:30–14:00', title: 'Lunch Break', type: 'Break' },
  { time: '14:00–14:45', title: 'Invited Talk', type: 'Speaker assignment to be announced' },
  { time: '14:45–15:30', title: 'Invited Talk: Yousra Aafer', type: '45 min, including Q&A and transition' },
  { time: '15:30–17:00', title: 'Poster Session', type: 'Up to 10 posters in the Shared Space' },
];

const sortByLastName = (records) => records.toSorted((left, right) =>
  left.lastName.localeCompare(right.lastName, 'en') || left.name.localeCompare(right.name, 'en'),
);

const speakerRecords = [
  {
    name: 'Yousra Aafer',
    lastName: 'Aafer',
    affiliation: 'University of Waterloo',
    role: 'Invited Speaker',
    url: 'https://uwaterloo.ca/math-innovation/contacts/yousra-aafer',
    image: '/people/yousra-aafer.jpg',
    imageAvailable: true,
  },
  {
    name: 'David Lie',
    lastName: 'Lie',
    affiliation: 'University of Toronto',
    role: 'Invited Speaker',
    url: 'https://www.ece.utoronto.ca/people/lie-d/',
    image: '/people/david-lie.jpg',
    imageAvailable: true,
  },
  {
    name: 'Yiwei Lu',
    lastName: 'Lu',
    affiliation: 'University of Ottawa',
    role: 'Invited Speaker',
    url: 'https://www.uottawa.ca/faculty-engineering/school-engineering-design-teaching-innovation/directory/yiwei-lu',
    image: '/people/yiwei-lu.jpg',
    imageAvailable: true,
  },
  {
    name: 'Sirisha Rambhatla',
    lastName: 'Rambhatla',
    affiliation: 'University of Waterloo',
    role: 'Invited Speaker',
    url: 'https://sirisharambhatla.com',
    image: '/people/sirisha-rambhatla.jpg',
    imageAvailable: true,
  },
  {
    name: 'Irina Rish',
    lastName: 'Rish',
    affiliation: 'Université de Montréal · Mila',
    role: 'Invited Speaker',
    url: 'https://www.irina-rish.com',
    image: '/people/irina-rish.jpg',
    imageAvailable: true,
  },
  {
    name: 'Yue Zhao',
    lastName: 'Zhao',
    affiliation: 'University of Southern California',
    role: 'Invited Speaker',
    url: 'https://yuezhao.me/',
    image: '/people/yue-zhao.jpg',
    imageAvailable: true,
  },
];

export const speakers = sortByLastName(speakerRecords);

export const lastNameListingNote = 'Listed alphabetically by last name.';

const organizerRecords = [
  { name: 'Xinfeng Li', lastName: 'Li', affiliation: 'The Hong Kong Polytechnic University', role: 'General Chair', image: '/people/xinfeng-li.png', imageAvailable: true },
  { name: 'Wenbo Pan', lastName: 'Pan', affiliation: 'City University of Hong Kong', role: 'Publicity Chair', image: '/people/wenbo-pan.jpg', imageAvailable: true },
  { name: 'Aditi Raghunathan', lastName: 'Raghunathan', affiliation: 'Carnegie Mellon University', role: 'Program Chair', image: '/people/aditi-raghunathan.jpg', imageAvailable: true },
  { name: 'Xinyue Shen', lastName: 'Shen', affiliation: 'University of Waterloo', role: 'Local Arrangement Chair', image: '/people/xinyue-shen.jpg', imageAvailable: true },
];

export const organizers = sortByLastName(organizerRecords);

export const studentOrganizers = [
  { name: 'Xin Gao', affiliation: 'Tokyo University of Science', role: 'Student Organizer', image: '/people/xin-gao.jpg', imageAvailable: true },
  { name: 'Can Shen', affiliation: 'The Hong Kong Polytechnic University', role: 'Student Organizer', image: '/people/can-shen.jpg', imageAvailable: true },
  { name: 'Xinzuo Wang', affiliation: 'University of Electronic Science and Technology of China', role: 'Student Organizer', image: '/people/xinzuo-wang.jpg', imageAvailable: true },
  { name: 'Haochen Shi', affiliation: 'Université de Montréal · Mila', role: 'Student Organizer', image: '/people/haochen-shi.jpg', imageAvailable: true },
];

const adviserRecords = [
  { name: 'Junhao Dong', lastName: 'Dong', affiliation: 'Nanyang Technological University', role: 'Advisory Board', image: '/people/junhao-dong.jpg', imageAvailable: true },
  { name: 'Neil Gong', lastName: 'Gong', affiliation: 'Duke University', role: 'Advisory Board', image: '/people/neil-gong.jpg', imageAvailable: true },
  { name: 'Tongliang Liu', lastName: 'Liu', affiliation: 'The University of Sydney', role: 'Advisory Board', image: '/people/tongliang-liu.jpg', imageAvailable: true },
  { name: 'Virginia Smith', lastName: 'Smith', affiliation: 'Carnegie Mellon University', role: 'Advisory Board', image: '/people/virginia-smith.jpg', imageAvailable: true },
  { name: 'Florian Tramèr', lastName: 'Tramèr', affiliation: 'ETH Zürich', role: 'Advisory Board', image: '/people/florian-tramer.jpg', imageAvailable: true },
  { name: 'Z. Jane Wang', lastName: 'Wang', affiliation: 'The University of British Columbia', role: 'Advisory Board', image: '/people/z-jane-wang.jpg', imageAvailable: true },
];

export const advisers = sortByLastName(adviserRecords);

export const submissionPolicy = {
  url: 'https://openreview.net/group?id=AAAI.org/2027/Workshop/LAUT',
  format: 'Full papers up to 7 pages, excluding references. Shorter papers are welcome.',
  style: 'AAAI two-column format.',
  review: 'Double-blind, with at least two reviews and a third review for borderline submissions.',
  publication: 'Non-archival. Authors retain the ability to submit expanded work elsewhere.',
  disclosure: 'Responsible disclosure is expected for work involving real systems or vulnerabilities.',
  destination: 'Submissions are handled through OpenReview.',
  profileNote: 'Authors should create their OpenReview profiles well before the deadline. New profiles created without an institutional email may require moderation; profiles created with an institutional email are activated automatically.',
};
