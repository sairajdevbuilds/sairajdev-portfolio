/**
 * Education Timeline Configuration
 * --------------------------------
 * Verified academic progression from Sairaj S. Pavnak's resume.
 * Semester details remain editable; no unverified CGPA or graduation year is added.
 */

export const educationData = [
  {
    id: 'be-aiml',
    program: 'B.E. in Artificial Intelligence & Machine Learning (AIML)',
    status: 'Student · 2024 – Present',
    institution: 'St. John College of Engineering and Management, Palghar',
    semester: '[Editable: Current Semester]',
    location: 'Palghar, Maharashtra',
    description:
      'Pursuing undergraduate engineering studies specializing in Artificial Intelligence and Machine Learning alongside hands-on full-stack web development.',
    focusAreas: [
      'Artificial Intelligence & Machine Learning',
      'Full-Stack Web Development (React.js, Node.js)',
      'AI Analytics & Recommendation Systems',
      'Software Engineering & Technical Documentation',
    ],
    editableFieldsNote:
      'Update current semester details in src/data/education.js as each term progresses.',
  },
  {
    id: 'diploma-cs',
    program: 'Diploma in Computer Engineering',
    status: 'Completed · 2022 – 2024',
    institution: "Vidhyavardhini's Bhausaheb Vartak Polytechnic, Vasai West",
    semester: '2022 – 2024',
    location: 'Vasai West, Maharashtra',
    description:
      'Completed computer engineering diploma with strong practical foundations in responsive web development, database-backed backends, and cloud deployment.',
    focusAreas: [
      'Final-Year Project: E-Learning Platform (Node.js, MySQL, AWS EC2)',
      'Responsive Websites (HTML, CSS, Bootstrap)',
      'Core Programming & Problem Solving',
    ],
  },
  {
    id: 'ssc',
    program: 'Secondary School Certificate (SSC)',
    status: 'Completed · 2021 – 2022',
    institution: 'Moreshwar Vidhyalaya and Junior College, Nallasopara East',
    semester: '2021 – 2022',
    location: 'Nallasopara East (PIN: 401 209)',
    description:
      'Completed secondary school education with foundational mathematics, science, and computing coursework.',
    focusAreas: ['Secondary School Curriculum'],
  },
];
