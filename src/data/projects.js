/**
 * Featured Projects Configuration
 * -------------------------------
 * Includes verified academic/internship projects and editable project entries.
 */

export const projectsData = [
  {
    id: 'e-learning-platform',
    title: 'E-Learning Platform (Web Application)',
    subtitle: 'Diploma Final-Year Project · 2022 – 2024',
    category: 'Full Stack & Cloud',
    status: 'Completed (2022 – 2024)',
    description:
      'A full-stack E-Learning web application built as my Diploma Final-Year Project and deployed on AWS EC2 to serve client requests reliably.',
    technologies: ['React.js', 'Node.js', 'MySQL', 'Bootstrap', 'JavaScript', 'AWS EC2'],
    highlights: [
      'Built a responsive frontend using React.js, Bootstrap, HTML, CSS, and JavaScript.',
      'Developed the backend with Node.js and MySQL to handle server-side operations.',
      'Deployed the application on an AWS EC2 instance to serve client requests efficiently.',
    ],
    visualTheme: 'blue',
    previewLabel: 'React · Node.js · MySQL · AWS EC2',
    screenshotUrl: '',
    githubUrl: '',
    demoUrl: '',
    isShowcaseFeatured: false,
  },
  {
    id: 'ai-exam-analytics',
    title: 'AI-Powered Exam Analytics Platform',
    subtitle: 'JEE, NEET & GET Analytics · Internship & Academic Focus',
    category: 'AI & Data Analytics',
    status: 'Internship & Academic Focus',
    description:
      'An exam analytics platform focused on JEE, NEET, and GET performance insights, combining responsive React.js interfaces with AI integrations and personalized recommendations.',
    technologies: [
      'React.js',
      'AI Integrations',
      'Data Visualization',
      'Agentic AI',
      'MLOps',
      'Big Data Analytics',
    ],
    highlights: [
      'Developed responsive exam analytics UIs using HTML, CSS, and React.js during internship work.',
      'Contributed to backend database integration and AI integrations for personalized recommendations.',
      'Explores Agentic AI, MLOps, and Big Data Analytics concepts for JEE, NEET, and GET analytics.',
    ],
    visualTheme: 'purple',
    previewLabel: 'React · AI Recommendations · MLOps',
    screenshotUrl: '',
    githubUrl: '',
    demoUrl: '',
    isShowcaseFeatured: false,
  },
  {
    id: 'job-easy',
    title: 'Job Easy',
    subtitle: 'Local Part-Time Job Platform',
    category: 'Full Stack MERN App',
    status: 'Editable Project Status',
    description:
      'A local part-time job platform connecting local job seekers with nearby employers through a clean, accessible web experience.',
    technologies: ['React.js', 'MongoDB', 'Express.js', 'Node.js'],
    highlights: [
      'Designed to bridge local part-time job seekers and employers.',
      'Structured on a React.js frontend with Express.js and MongoDB backend architecture.',
      'Editable details — add verified screenshots and repository links in src/data/projects.js.',
    ],
    visualTheme: 'blue',
    previewLabel: 'MERN Stack · Local Hiring Focus',
    screenshotUrl: '',
    githubUrl: '',
    demoUrl: '',
    isShowcaseFeatured: false,
  },
  {
    id: 'samarthya-platform',
    title: 'Samarthya – Career & Aptitude Platform',
    subtitle: 'Project-Related Research & Development Exposure',
    category: 'R&D Exposure & Web Audit',
    status: 'Research & Development Exposure',
    description:
      'A career guidance and cognitive aptitude technology platform. Presented here specifically from the perspective of my project-related research, technical analysis, and practical R&D exposure.',
    technologies: [
      'Website Research',
      'Technical Audit',
      'Blueprint Preparation',
      'Frontend & Backend Analysis',
    ],
    highlights: [
      'My Contributions: Website research & analysis, technical audit, blueprint preparation, and workflow documentation.',
      'Clearly distinguished from overall product ownership — full platform belongs to PR Digital Solutions / Samarthya.',
      'Live reference platform accessible via the Samarthya Showcase.',
    ],
    showcaseDetails: {
      overallProduct:
        'Samarthya is a career guidance and cognitive aptitude technology platform hosted at test.prdigitalsolutions.com, focused on structured career assessment and guidance workflows.',
      myContributions: [
        'Conducted website research and structural user-flow analysis.',
        'Performed website audit checks to review layout, responsiveness, and technical clarity.',
        'Prepared technical documentation and blueprint notes supporting development understanding.',
        'Researched frontend, backend, and WordPress architecture concepts in a practical workflow context.',
      ],
      disclaimer:
        'Note: These contributions represent my practical research, audit, and development exposure rather than claiming ownership of the complete product.',
    },
    visualTheme: 'cyan-purple',
    previewLabel: 'Career & Cognitive Aptitude Tech',
    screenshotUrl: '',
    githubUrl: '',
    demoUrl: 'https://test.prdigitalsolutions.com/',
    referenceUrl: 'https://test.prdigitalsolutions.com/',
    isShowcaseFeatured: true,
  },
];
