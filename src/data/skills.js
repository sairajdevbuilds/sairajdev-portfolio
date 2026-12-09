/**
 * Technical Skills Configuration
 * ------------------------------
 * Explicitly separates Practical Experience from Technologies Currently Learning.
 * Uses transparent status labels instead of arbitrary proficiency percentages.
 */

export const skillCategories = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'other', label: 'AI, Data & Tools' },
];

export const skillsData = [
  // Frontend (Practical Experience)
  {
    name: 'HTML5',
    category: 'frontend',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Semantic markup, accessible document structure, and responsive web page layouts.',
  },
  {
    name: 'CSS3',
    category: 'frontend',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Consistent styling, Flexbox/Grid responsive layouts, and modern UI animations.',
  },
  {
    name: 'JavaScript',
    category: 'frontend',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Interactive browser logic, ES6+ patterns, and dynamic frontend behavior.',
  },
  {
    name: 'React.js',
    category: 'frontend',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Component-driven UIs built across internships and full-stack web projects.',
  },
  {
    name: 'Material UI & Bootstrap',
    category: 'frontend',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Responsive component systems and rapid, structured UI styling.',
  },

  // Backend (Practical Experience)
  {
    name: 'Node.js',
    category: 'backend',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Server-side JavaScript runtime used in full-stack applications and E-Learning backend.',
  },
  {
    name: 'Express.js',
    category: 'backend',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'RESTful API routing, middleware structure, and database integration.',
  },

  // Database (Practical Experience)
  {
    name: 'MongoDB',
    category: 'database',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'NoSQL document modeling and CRUD workflows for MERN web applications.',
  },
  {
    name: 'MySQL',
    category: 'database',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Relational database integration used in the Diploma E-Learning Platform backend.',
  },

  // Tools, Cloud & Data (Practical Experience)
  {
    name: 'Git',
    category: 'other',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Version tracking, debugging workflows, and collaborative source control.',
  },
  {
    name: 'GitHub',
    category: 'other',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Repository management, code collaboration, and technical documentation.',
  },
  {
    name: 'AWS EC2',
    category: 'other',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Cloud deployment experience hosting the E-Learning Platform on an EC2 instance.',
  },
  {
    name: 'Excel & Google Sheets',
    category: 'other',
    tier: 'practical',
    statusLabel: 'Practical Experience',
    summary: 'Data formatting, basic formulas, sorting, filtering, and structured data organization.',
  },

  // AI, Analytics & Emerging Interests (Currently Learning / Exposure)
  {
    name: 'Python',
    category: 'other',
    tier: 'learning',
    statusLabel: 'Currently Learning',
    summary: 'Core language for AI/ML coursework, analytics scripting, and intelligent systems.',
  },
  {
    name: 'Artificial Intelligence',
    category: 'other',
    tier: 'learning',
    statusLabel: 'Currently Learning',
    summary: 'Applied AI integrations for exam analytics, recommendation systems, and agentic concepts.',
  },
  {
    name: 'Machine Learning',
    category: 'other',
    tier: 'learning',
    statusLabel: 'Currently Learning',
    summary: 'Studying supervised/unsupervised modeling and personalized recommendation workflows.',
  },
  {
    name: 'Data Visualization',
    category: 'other',
    tier: 'learning',
    statusLabel: 'Exposure & Learning',
    summary: 'Applied during AI Exam Analytics internship for presenting student performance insights.',
  },
  {
    name: 'MLOps',
    category: 'other',
    tier: 'learning',
    statusLabel: 'Currently Learning',
    summary: 'Exploring model lifecycle pipelines, reproducibility, and AI system deployment.',
  },
  {
    name: 'Big Data Analytics',
    category: 'other',
    tier: 'learning',
    statusLabel: 'Currently Learning',
    summary: 'Exploring large-scale analytical workflows in competitive exam analytics contexts.',
  },
];
