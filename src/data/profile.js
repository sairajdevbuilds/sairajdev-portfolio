/**
 * Central Profile, Social Links & Resume Configuration
 * ----------------------------------------------------
 * Pre-populated with verified details from Sairaj S. Pavnak's resume.
 * Social URLs not yet provided (GitHub, LinkedIn, YouTube) remain configurable.
 */

export const profileData = {
  name: 'Sairaj Pavnak',
  fullName: 'Sairaj S. Pavnak',
  initials: 'SP',
  tagline: 'AIML Student | Aspiring AI Engineer | Full Stack Developer',
  roleTags: ['AIML Student', 'Aspiring AI Engineer', 'Full Stack Developer'],
  availabilityNote: 'Open to AI/ML & Full Stack Internship Opportunities',
  location: 'Mumbai, Maharashtra',
  phone: '+91 8788604582',
  avatarUrl: '/images/sairaj-pavnak.jpg',

  hero: {
    greeting: "Hi, I'm Sairaj Pavnak",
    headline: 'Building Intelligent Experiences Through AI & Full Stack Development.',
    subtitle:
      "I'm an Artificial Intelligence and Machine Learning student passionate about building modern web applications, intelligent systems, and practical technology solutions.",
  },

  about: {
    heading: 'Bridging Full Stack Engineering & Applied AI',
    intro:
      "I'm an AIML student with a strong interest in Artificial Intelligence, Machine Learning, and Full Stack Web Development. I enjoy exploring new technologies, building practical projects, and improving my technical skills through hands-on learning.",
    resumeSummary:
      'Currently pursuing a B.E. in AI & Machine Learning at St. John College of Engineering and Management, Palghar, building on a Diploma in Computer Engineering. Completed hands-on internships in web design and AI-integrated exam analytics application development using React.js, Node.js, HTML5, CSS3, Git, and structured data tools.',
    careerGoal:
      'Focused on leveraging real-world internship experience in React.js, Node.js, and AI analytics integrations to contribute to impactful engineering teams while growing into an AI Engineer.',
    interests: [
      {
        title: 'Artificial Intelligence',
        description: 'Exploring AI integrations for analytics, recommendation systems, and agentic workflows.',
        category: 'AI',
      },
      {
        title: 'Machine Learning',
        description: 'Building foundations in predictive modeling, data patterns, and evaluation.',
        category: 'AI',
      },
      {
        title: 'Web Development',
        description: 'Designing responsive, user-focused web interfaces with clean layouts and UX.',
        category: 'Engineering',
      },
      {
        title: 'Frontend Development',
        description: 'Crafting modular React.js, Material UI, and Bootstrap components.',
        category: 'Engineering',
      },
      {
        title: 'Backend Development',
        description: 'Developing Node.js & Express.js backends with MySQL and MongoDB integrations.',
        category: 'Engineering',
      },
      {
        title: 'Software Engineering',
        description: 'Applying Git version control, debugging, technical audits, and structured documentation.',
        category: 'Engineering',
      },
      {
        title: 'Cloud and AI Technologies',
        description: 'Deploying web applications on AWS EC2 while exploring MLOps and cloud infrastructure.',
        category: 'Cloud & AI',
      },
    ],
  },

  /**
   * Configurable Social & Contact Links
   * Email is populated from your verified resume; add GitHub, LinkedIn, and YouTube URLs when ready.
   */
  socials: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/sairajdevbuilds',
      placeholderHint: 'Add your GitHub profile URL in src/data/profile.js',
    },
    linkedin: {
      label: 'LinkedIn',
      url: '', // e.g. 'https://linkedin.com/in/your-profile'
      placeholderHint: 'Add your LinkedIn profile URL in src/data/profile.js',
    },
    youtube: {
      label: 'YouTube',
      url: '', // e.g. 'https://youtube.com/@your-channel'
      placeholderHint: 'Add your YouTube channel URL in src/data/profile.js',
    },
    email: {
      label: 'Email',
      address: 'sairajpavnak@gmail.com',
      placeholderHint: 'Add your contact email in src/data/profile.js',
    },
  },

  /**
   * Official Uploaded Resume Configuration
   */
  resume: {
    isUploaded: true,
    fileUrl: '/resume/Sairaj-Pavnak-Resume.pdf',
    downloadFilename: 'Sairaj-Pavnak-Resume.pdf',
    lastUpdated: 'June 2026',
    setupNote:
      'Resume PDF is hosted at public/resume/Sairaj-Pavnak-Resume.pdf and ready for viewing or download.',
  },
};
