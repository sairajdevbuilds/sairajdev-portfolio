/**
 * Learning Journey Roadmap Configuration
 * --------------------------------------
 * Tracks progression from web fundamentals to Full Stack, AI Engineering, MLOps, and Cloud & AI.
 * Uses editable status tags instead of fabricated percentage bars.
 *
 * Valid statuses: 'Practiced' | 'Building' | 'Exploring' | 'Upcoming'
 */

export const roadmapStatusConfig = {
  Practiced: {
    label: 'Practiced',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    dotClass: 'bg-sky-400',
  },
  Building: {
    label: 'Building',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    dotClass: 'bg-indigo-400',
  },
  Exploring: {
    label: 'Exploring',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    dotClass: 'bg-purple-400',
  },
  Upcoming: {
    label: 'Upcoming',
    badgeClass: 'bg-slate-700/40 text-slate-300 border-slate-600/50',
    dotClass: 'bg-slate-400',
  },
};

export const roadmapData = [
  {
    step: 1,
    title: 'HTML',
    phase: 'Web Foundations',
    status: 'Practiced',
    note: 'Semantic HTML5 structure, forms, and accessible document architecture.',
  },
  {
    step: 2,
    title: 'CSS',
    phase: 'Web Foundations',
    status: 'Practiced',
    note: 'Responsive CSS3 layouts with Flexbox, Grid, and modern styling.',
  },
  {
    step: 3,
    title: 'JavaScript',
    phase: 'Web Foundations',
    status: 'Practiced',
    note: 'Core language mechanics, async programming, and interactive browser logic.',
  },
  {
    step: 4,
    title: 'React',
    phase: 'Frontend Engineering',
    status: 'Practiced',
    note: 'Built responsive UIs with React.js & Material UI across internships and projects.',
  },
  {
    step: 5,
    title: 'Node.js',
    phase: 'Backend Engineering',
    status: 'Practiced',
    note: 'Built server-side applications and database integrations (MySQL & MongoDB).',
  },
  {
    step: 6,
    title: 'Express.js',
    phase: 'Backend Engineering',
    status: 'Building',
    note: 'API routing, middleware, and backend integration.',
  },
  {
    step: 7,
    title: 'MongoDB',
    phase: 'Database Layer',
    status: 'Building',
    note: 'Document-oriented storage and full stack CRUD workflows.',
  },
  {
    step: 8,
    title: 'Full Stack Development',
    phase: 'Integrated Systems',
    status: 'Building',
    note: 'Connecting frontend UIs, REST APIs, and databases into cohesive projects like Job Easy.',
  },
  {
    step: 9,
    title: 'Python',
    phase: 'AI & Data Core',
    status: 'Exploring',
    note: 'Strengthening Python fluency for machine learning and analytics pipelines.',
  },
  {
    step: 10,
    title: 'Machine Learning',
    phase: 'AI & Data Core',
    status: 'Exploring',
    note: 'Studying core ML algorithms, model training concepts, and evaluation.',
  },
  {
    step: 11,
    title: 'AI Engineering',
    phase: 'Applied Intelligence',
    status: 'Exploring',
    note: 'Exploring Agentic AI concepts and intelligent application architectures.',
  },
  {
    step: 12,
    title: 'MLOps',
    phase: 'Production AI',
    status: 'Exploring',
    note: 'Learning lifecycle practices for reproducible ML pipelines and exam analytics.',
  },
  {
    step: 13,
    title: 'Cloud & AI',
    phase: 'Scale & Deployment',
    status: 'Upcoming',
    note: 'Deepening knowledge of cloud platforms and scalable AI deployments.',
  },
];
