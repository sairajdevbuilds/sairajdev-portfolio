/**
 * Achievements, Activities & Certifications Configuration
 * -------------------------------------------------------
 * Grounded in Sairaj S. Pavnak's verified resume details.
 */

export const activitiesData = [
  {
    id: 'academic-projects',
    title: 'Academic Projects',
    category: 'Technical',
    status: 'Verified',
    description:
      'Built an E-Learning Platform (React.js, Node.js, MySQL, AWS EC2) as my Diploma Final-Year Project, and actively exploring AI Exam Analytics (JEE, NEET, GET) and Job Easy.',
  },
  {
    id: 'technical-presentations',
    title: 'Technical Presentations',
    category: 'Communication',
    status: 'Active',
    description:
      'Presenting technical architectures, final-year project workflows, and website audit blueprints clearly to mentors and peers.',
  },
  {
    id: 'hackathon-participation',
    title: 'Hackathon Participation',
    category: 'Engineering',
    status: 'Editable Details',
    description:
      '[Editable: Add verified hackathon name, date, problem statement, and team role once confirmed.]',
    isEditablePlaceholder: true,
  },
  {
    id: 'technical-learning',
    title: 'Continuous Technical Learning',
    category: 'Growth',
    status: 'Ongoing',
    description:
      'Expanding practical skills across React.js, Node.js, Python, Machine Learning, Data Visualization, MLOps, and Cloud & AI.',
  },
  {
    id: 'cricket',
    title: 'Cricket',
    category: 'Sports & Teamwork',
    status: 'College Team',
    description:
      'Member of the college cricket team — developing teamwork, leadership under pressure, and match-time focus.',
  },
  {
    id: 'musical-instruments',
    title: 'Musical Instruments',
    category: 'Creative',
    status: 'Performer',
    description:
      'Plays traditional and folk percussion & string instruments including the Pakhwaj, Dholki, and Banjo.',
  },
];

/**
 * Certifications
 * Includes verified ShriAlvin IT Solutions certificate plus an editable template slot.
 */
export const certificationsData = [
  {
    id: 'cert-shrialvin-webdev',
    title: 'Certificate of Internship Completion (Web Development)',
    issuer: 'ShriAlvin IT Solutions Pvt. Ltd.',
    date: 'June 2026',
    credentialUrl: '', // Optional: upload or link verified certificate URL
    status: 'Verified',
    isPlaceholder: false,
    note: 'Awarded upon completing the Web Application Developer Internship (AI Exam Analytics, 28 May 2026 – 29 Jun 2026).',
  },
  {
    id: 'cert-slot-editable',
    title: '[Editable: Additional Certification Title]',
    issuer: '[Editable: Issuing Organization]',
    date: '[Editable: Completion Date]',
    credentialUrl: '',
    status: 'Ready to Add',
    isPlaceholder: true,
    note: 'Add future verified AI/ML, Cloud, or Full Stack certifications in src/data/achievements.js.',
  },
];
