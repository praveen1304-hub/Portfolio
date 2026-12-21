import smartParkingThumb from '../assets/projects/smart-parking.svg';
import geoAttendThumb from '../assets/projects/geo-attend.svg';
import campusPulseThumb from '../assets/projects/campus-pulse.svg';
import bloodDonorThumb from '../assets/projects/blood-donor.svg';
import babyGuardThumb from '../assets/projects/baby-guard.svg';

/**
 * Central portfolio content configuration.
 * Update placeholder URLs (GitHub repo links, live demo links, certificate
 * verification URLs, or optional formEndpoint) with your exact personal links before deployment.
 */
export const personalInfo = {
  brandName: 'Praveen',
  fullName: 'Praveen',
  lastInitial: 'R',
  title: 'Full Stack Developer & AI Enthusiast',
  greeting: "Hello, I'm",
  heroBio:
    'Passionate about building innovative web solutions and exploring the world of Artificial Intelligence & Data Science. Let’s create something amazing together!',
  availability: 'Available for Internships',
  email: 'praveen1304rgmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/praveen-r-727a03293/',
  linkedinDisplay: 'linkedin.com/in/praveen-r-727a03293',
  githubUrl: 'https://github.com/praveen1304-hub',q
  githubDisplay: 'github.com/praveen1304-hub',
  resumePath: '/resume.pdf',
  location: 'Namakkal, Tamil Nadu, India',
  // Optional Formspree / Web3Forms endpoint for direct server submission alongside mailto fallback
  formEndpoint: '',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const aboutData = {
  eyebrow: 'About Me',
  headingPrefix: 'Who Am',
  headingHighlight: 'I?',
  description:
    "I'm Praveen R, a B.Tech Artificial Intelligence & Data Science student at Gnanamani College of Technology. I enjoy designing responsive full-stack web applications, analyzing data for practical insights, and building real-world software systems that solve everyday problems.",
  secondaryDescription:
    'My career objective is to contribute as a Full Stack Software Developer—combining clean React.js interfaces with reliable Python, Flask, and MySQL architectures while applying AI and Data Science techniques to create practical impact.',
  quickFacts: [
    { label: 'Degree', value: 'B.Tech AI & Data Science' },
    { label: 'Institution', value: 'Gnanamani College of Technology' },
    { label: 'Core Stack', value: 'Python, Flask, React.js, MySQL' },
    { label: 'Status', value: 'Open to Internships & Entry Roles' },
  ],
  highlights: [
    'Full Stack Web Development',
    'Python & React.js Engineering',
    'Applied AI & Data Science',
  ],
};

export const skillCategories = [
  {
    id: 'frontend',
    category: 'Frontend',
    skills: [
      { id: 'html5', name: 'HTML5', level: 'Semantic Markup' },
      { id: 'css3', name: 'CSS3', level: 'Responsive Styling' },
      { id: 'javascript', name: 'JavaScript', level: 'Interactive UI' },
      { id: 'react', name: 'React.js', level: 'Component Architecture' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    skills: [
      { id: 'python', name: 'Python', level: 'Server Logic' },
      { id: 'flask', name: 'Flask', level: 'RESTful APIs' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    skills: [{ id: 'mysql', name: 'MySQL', level: 'Relational Schemas' }],
  },
  {
    id: 'programming',
    category: 'Programming',
    skills: [
      { id: 'python', name: 'Python', level: 'Scripting & AI' },
      { id: 'c', name: 'C', level: 'Core Fundamentals' },
      { id: 'javascript', name: 'JavaScript', level: 'ES6+ Logic' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    skills: [
      { id: 'git', name: 'Git', level: 'Version Control' },
      { id: 'github', name: 'GitHub', level: 'Code Collaboration' },
      { id: 'docker', name: 'Docker', level: 'Containerization' },
    ],
  },
  {
    id: 'other',
    category: 'Other',
    skills: [
      { id: 'data-analysis', name: 'Data Analysis', level: 'EDA & Insights' },
      { id: 'dsa', name: 'DSA', level: 'Problem Solving' },
    ],
  },
];

export const projectsData = [
  {
    id: 'smart-parking',
    title: 'Smart Parking Management System',
    category: 'Full Stack • Flask & MySQL',
    shortDescription:
      'Smart web solution for real-time parking slot tracking, availability monitoring, and streamlined vehicle booking.',
    fullDescription:
      'An end-to-end parking management web application designed to eliminate manual lot congestion. Users can inspect real-time slot occupancy, reserve bays, and track entry/exit logs through an intuitive administrative dashboard.',
    problemStatement:
      'Traditional parking lots rely on manual paper logs and guesswork, causing drivers to waste time searching for vacant bays while operators lack visibility into occupancy and daily usage.',
    solution:
      'Built a centralized Flask and MySQL web platform featuring a live color-coded slot availability grid, automated reservation workflows, and structured entry/exit record management.',
    myContribution:
      'Designed the MySQL relational schema for parking bays and vehicle logs, implemented Flask backend routes for slot reservation and checkout, and built the responsive frontend dashboard.',
    thumbnail: smartParkingThumb,
    technologies: ['Python', 'Flask', 'MySQL', 'HTML5', 'CSS3'],
    features: [
      'Real-time parking slot status grid (available, occupied, EV bays)',
      'Automated slot reservation and vehicle check-in/check-out records',
      'Admin analytics view for daily utilization and revenue summary',
    ],
    githubUrl: 'https://github.com/praveen1304-hub',
    liveUrl: '',
  },
  {
    id: 'geo-attend',
    title: 'Geo-Attend',
    category: 'React.js & Flask',
    shortDescription:
      'Location-based attendance tracking system that verifies check-ins using campus geofencing boundaries.',
    fullDescription:
      'A smart attendance platform built to automate student and team check-ins using browser geolocation coordinates. It validates user proximity to an authorized campus radius before recording verified attendance.',
    problemStatement:
      'Manual roll calls consume valuable instructional time, while basic online attendance forms remain vulnerable to proxy check-ins from outside campus.',
    solution:
      'Engineered a geofenced attendance portal using React.js and browser geolocation validation paired with Flask APIs to verify proximity within a designated campus radius before logging attendance.',
    myContribution:
      'Implemented the React.js geolocation check-in flow, coordinate boundary validation logic in Flask, and MySQL attendance history tables for students and coordinators.',
    thumbnail: geoAttendThumb,
    technologies: ['React.js', 'JavaScript', 'Flask', 'MySQL'],
    features: [
      'GPS geofence validation to prevent proxy check-ins',
      'Live attendance percentage overview and session history',
      'Role-based views for students and faculty coordinators',
    ],
    githubUrl: 'https://github.com/praveen1304-hub',
    liveUrl: '',
  },
  {
    id: 'campus-pulse',
    title: 'CampusPulse',
    category: 'React.js & Flask',
    shortDescription:
      'Centralized campus event management platform for discovering hackathons, workshops, and student club activities.',
    fullDescription:
      'A unified event discovery and registration portal tailored for college campuses. Students can browse upcoming technical symposiums, reserve passes, and receive schedule updates in one clean interface.',
    problemStatement:
      'Campus technical events, workshops, and club announcements are often scattered across messaging groups and posters, causing students to miss registration deadlines.',
    solution:
      'Created a single hub where organizers publish structured event listings and students filter, search, and register for passes seamlessly.',
    myContribution:
      'Developed reusable React.js event cards, category filter and search controls, registration flows, and Flask endpoints for event management.',
    thumbnail: campusPulseThumb,
    technologies: ['React.js', 'JavaScript', 'CSS3', 'Flask'],
    features: [
      'Interactive event catalog with category filtering and search',
      'Quick student registration workflow and digital event passes',
      'Organizer dashboard for publishing schedules and tracking signups',
    ],
    githubUrl: 'https://github.com/praveen1304-hub',
    liveUrl: '',
  },
  {
    id: 'college-blood-donor-network',
    title: 'College Blood Donor Network',
    category: 'Full Stack • Flask & MySQL',
    shortDescription:
      'Campus-wide blood donor directory connecting verified student donors with urgent medical recipients.',
    fullDescription:
      'A community health web platform enabling rapid blood group search across a verified campus student network. Designed to reduce response times during emergencies with clean blood-group filtering and donor availability status.',
    problemStatement:
      'Finding compatible blood donors quickly during medical emergencies on campus is difficult without an organized, up-to-date donor availability directory.',
    solution:
      'Built a searchable blood-group directory backed by MySQL and Flask that filters active donors by blood group while maintaining privacy-aware coordinator contact flows.',
    myContribution:
      'Structured the donor database, implemented blood-group filtering queries and availability toggles in Flask, and crafted a clear, urgent-action UI in HTML5 and CSS3.',
    thumbnail: bloodDonorThumb,
    technologies: ['Python', 'Flask', 'MySQL', 'HTML5', 'CSS3'],
    features: [
      'Instant filtering by blood group (O+, A+, B+, AB-, etc.)',
      'Verified donor availability status and emergency request board',
      'Privacy-conscious contact workflow for campus coordinators',
    ],
    githubUrl: 'https://github.com/praveen1304-hub',
    liveUrl: '',
  },
  {
    id: 'baby-guard-system',
    title: 'Baby Guard System',
    category: 'Python, React & Data Analysis',
    shortDescription:
      'Smart infant safety monitoring dashboard tracking ambient conditions, sound activity, and instant alerts.',
    fullDescription:
      'An intelligent monitoring interface built to assist parents and caregivers by tracking nursery temperature, sound thresholds, and motion alerts in real time with a clean alert-driven UI.',
    problemStatement:
      'Caregivers cannot continuously watch nursery environmental metrics and subtle audio cues from another room without reliable threshold monitoring.',
    solution:
      'Designed an alert-driven dashboard combining Python/Flask data handling with React.js visual telemetry to surface temperature, sound level, and threshold alerts clearly.',
    myContribution:
      'Built the telemetry visualization layout in React.js, implemented Python data processing and anomaly threshold checks in Flask, and organized real-time alert status cards.',
    thumbnail: babyGuardThumb,
    technologies: ['Python', 'Flask', 'React.js', 'Data Analysis'],
    features: [
      'Live nursery sensor telemetry for temperature and ambient noise',
      'Anomaly threshold detection with immediate parent alert indicators',
      'Clean mobile-friendly monitoring interface for continuous oversight',
    ],
    githubUrl: 'https://github.com/praveen1304-hub',
    liveUrl: '',
  },
];

export const timelineData = [
  {
    id: 'btech-ai-ds',
    type: 'education',
    title: 'B.Tech – Artificial Intelligence & Data Science',
    organization: 'Gnanamani College of Technology, Namakkal',
    period: '2022 – 2026',
    description:
      'Undergraduate coursework focused on Artificial Intelligence, Data Science, Database Management Systems, Data Structures & Algorithms, and Full Stack Web Engineering.',
    highlights: [
      'Core focus on Python, Data Structures & Algorithms, DBMS, and Applied Machine Learning.',
      'Built multiple full-stack campus and community software projects using React.js, Flask, and MySQL.',
    ],
  },
  {
    id: 'inamigos-internship',
    type: 'experience',
    title: 'InAmigos Foundation',
    role: 'AI Web Development Internship',
    organization: 'InAmigos Foundation',
    period: '2025',
    description:
      'Worked on AI-assisted web development workflows, responsive UI implementation, and practical full-stack features supporting community initiatives.',
    highlights: [
      'Implemented responsive web interfaces and frontend components aligned with organizational workflows.',
      'Integrated AI-assisted development and practical full-stack features to support community initiatives.',
    ],
  },
];

export const journeyQuote =
  'Building a career in Full Stack Development and AI, with a goal to create impactful solutions for a smarter tomorrow.';

export const certificationsData = [
  {
    id: 'python-great-learning',
    course: 'Python Programming',
    organization: 'Great Learning',
    iconId: 'python',
    year: '2024',
    summary:
      'Covered core Python syntax, data structures, functions, object-oriented programming, and problem-solving fundamentals.',
    // Replace with your actual credential verification URL when available
    verificationUrl: 'https://www.mygreatlearning.com/',
    isPlaceholderLink: true,
  },
  {
    id: 'fullstack-skilldzire',
    course: 'Full Stack Development',
    organization: 'SkillDzire',
    iconId: 'react',
    year: '2025',
    summary:
      'Hands-on training across frontend interfaces, RESTful backend services, relational databases, and deployment practices.',
    // Replace with your actual credential verification URL when available
    verificationUrl: 'https://skilldzire.com/',
    isPlaceholderLink: true,
  },
  {
    id: 'data-science-great-learning',
    course: 'Data Science Basics',
    organization: 'Great Learning',
    iconId: 'data-analysis',
    year: '2024',
    summary:
      'Introduced exploratory data analysis, statistical reasoning, data visualization workflows, and foundational ML concepts.',
    // Replace with your actual credential verification URL when available
    verificationUrl: 'https://www.mygreatlearning.com/',
    isPlaceholderLink: true,
  },
];
