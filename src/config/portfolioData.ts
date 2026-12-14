import {
  CertificateGroup,
  EducationItem,
  InterestItem,
  SkillItem,
  SocialLink,
} from '../types/portfolio';

export const PROFILE_DATA = {
  brand: 'RUPA SINGH',
  name: 'Rupa Singh',
  headline: 'Software Engineer passionate about building projects.',
  profileImage: '/Images/img.webp',
  profileFallbackImage: '/Images/img.jpg',
  resumeUrl: '/Images/Rupa_kumari_Resume.pdf',
  heroParagraphs: [
    'I’m a passionate Computer Science student with a strong interest in Full Stack Development. I enjoy building seamless web applications by working across both frontend and backend using HTML, CSS, JavaScript, React, Node.js, PHP, Python, and databases.',
    'Detail-oriented and self-motivated, I love solving real-world problems through clean, efficient, and scalable code—striving to grow as a skilled Full Stack Developer and contribute to impactful, innovative projects.',
  ],
  aboutBio:
    'I’m a passionate Computer Science student with a strong interest in Full Stack Development. I enjoy building seamless web applications by working across both frontend and backend, using technologies like HTML, CSS, JavaScript, React, Node.js, PHP, Python, and databases. I’m detail-oriented, self-motivated, and love solving real-world problems through clean, efficient, and scalable code. My goal is to grow as a skilled Full Stack Developer and contribute to impactful, innovative projects.',
  contact: {
    intro:
      'I’m always open to connect for opportunities, collaborations, or meaningful conversations. Feel free to reach out through any contact method below—I look forward to exchanging ideas and exploring new possibilities.',
    email: 'rupasingh10456@gmail.com',
    phone: '+91 9153832633',
    location: 'Undri, Pune, Mumbai, 411060',
  },
  footerCredit: '@Powered By Rupa Singh',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rupa-singh-608a5324b',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Rupasingh22',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:rupasingh10456@gmail.com',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/rupa_singh22_/',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/share/17QGmLp5MW/',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'rku',
    institution: 'Rk University , Rajkot , Gujarat',
    degree: 'Bachelor Of Technology in Computer Science',
    period: 'Sept 2022 – May 2026',
    location: 'Rajkot, Gujarat',
    image: '/Images/school.webp',
    fallbackImage: '/Images/school.jpg',
    description:
      'I completed my studies from RK University, gaining a strong foundation in Computer Science. I am passionate about Full Stack Development, eager to build innovative, efficient, and scalable web solutions',
    highlights: ['Computer Science', 'Full Stack Development', 'Scalable Web Solutions'],
  },
  {
    id: 'ss-high-school',
    institution: 'SS High School Basantpur , Bihar',
    degree: 'Intermediate (Science Stream)',
    period: 'Apr 2020 – Mar 2022',
    location: 'Basantpur, Bihar',
    image: '/Images/school2.webp',
    fallbackImage: '/Images/school2.jpg',
    description:
      'I completed my 12th grade from S S High School in the Science stream, building a strong foundation in mathematics and science, which fueled my passion for technology and programming',
    highlights: ['Science Stream', 'Mathematics', 'Programming Foundation'],
  },
  {
    id: 'high-school',
    institution: 'High School Basantpur , Bihar',
    degree: 'Matriculation',
    period: '2020',
    location: 'Basantpur, Bihar',
    image: '/Images/school1.webp',
    fallbackImage: '/Images/school1.jpg',
    description:
      'I completed my 10th grade from Basantpur High School, building a strong academic foundation and developing curiosity for learning and technology',
    highlights: ['Academic Foundation', 'Technology Curiosity'],
  },
];

export const INTERESTS_DATA: InterestItem[] = [
  {
    id: 'frontend',
    title: 'FRONTEND DEVELOPMENT',
    description:
      'Frontend Developer skilled in HTML, CSS, Tailwind CSS, JavaScript, and React.js, with expertise in building responsive, scalable, and high-performance web applications focused on exceptional user experience.',
    tags: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'BACKEND DEVELOPMENT',
    description:
      'Backend Developer skilled in PHP, Java, Python, Node.js, and Express.js, with expertise in building secure, scalable, and high-performance server-side applications, APIs, and authentication systems.',
    tags: ['PHP', 'Java', 'Python', 'Node.js', 'Express.js'],
  },
  {
    id: 'database',
    title: 'DATABASE MANAGEMENT',
    description:
      'Database Developer skilled in MySQL and MongoDB, with expertise in database design, query optimization, data modeling, and efficient data management for scalable applications.',
    tags: ['MySQL', 'MongoDB', 'Data Modeling', 'Query Optimization'],
  },
];

/**
 * All 18 existing skills preserved exactly as listed in the original portfolio.
 */
export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'html',
    name: 'HTML',
    icon: '/Images/html.svg',
    category: 'Frontend',
    proficiency: 95,
    accentColor: '#f97316',
  },
  {
    id: 'css',
    name: 'CSS',
    icon: '/Images/css.svg',
    category: 'Frontend',
    proficiency: 92,
    accentColor: '#38bdf8',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    icon: '/Images/bootstrap.svg',
    category: 'Frontend',
    proficiency: 88,
    accentColor: '#a855f7',
  },
  {
    id: 'javascript',
    name: 'JAVASCRIPT',
    icon: '/Images/javascript.svg',
    category: 'Frontend',
    proficiency: 90,
    accentColor: '#facc15',
  },
  {
    id: 'react',
    name: 'REACT JS',
    icon: '/Images/reactjs.svg',
    category: 'Frontend',
    proficiency: 88,
    accentColor: '#22d3ee',
  },
  {
    id: 'github',
    name: 'GITHUB',
    icon: '/Images/github.svg',
    category: 'Tools',
    proficiency: 86,
    accentColor: '#e2e8f0',
  },
  {
    id: 'nodejs',
    name: 'NODE JS',
    icon: '/Images/nodejs.svg',
    category: 'Backend',
    proficiency: 85,
    accentColor: '#4ade80',
  },
  {
    id: 'python',
    name: 'PYTHON',
    icon: '/Images/python.svg',
    category: 'Backend',
    proficiency: 86,
    accentColor: '#fbbf24',
  },
  {
    id: 'java',
    name: 'JAVA',
    icon: '/Images/java.svg',
    category: 'Backend',
    proficiency: 84,
    accentColor: '#fb923c',
  },
  {
    id: 'mongodb',
    name: 'MONGODB',
    icon: '/Images/mongodb.svg',
    category: 'Database & Data',
    proficiency: 84,
    accentColor: '#22c55e',
  },
  {
    id: 'php',
    name: 'PHP',
    icon: '/Images/php.svg',
    category: 'Backend',
    proficiency: 85,
    accentColor: '#818cf8',
  },
  {
    id: 'dotnet',
    name: '.NET',
    icon: '/Images/dotnet.svg',
    category: 'Backend',
    proficiency: 80,
    accentColor: '#a78bfa',
  },
  {
    id: 'sql',
    name: 'SQL',
    icon: '/Images/sql.svg',
    category: 'Database & Data',
    proficiency: 88,
    accentColor: '#38bdf8',
  },
  {
    id: 'tailwindcss',
    name: 'TAILWIND CSS',
    icon: '/Images/tailwindcss.svg',
    category: 'Frontend',
    proficiency: 92,
    accentColor: '#22d3ee',
  },
  {
    id: 'vscode',
    name: 'VS CODE',
    icon: '/Images/visualstudio.svg',
    category: 'Tools',
    proficiency: 94,
    accentColor: '#3b82f6',
  },
  {
    id: 'numpy',
    name: 'NUMPY',
    icon: '/Images/ai.png',
    category: 'Database & Data',
    proficiency: 80,
    accentColor: '#38bdf8',
  },
  {
    id: 'pandas',
    name: 'PANDAS',
    icon: '/Images/ml.png',
    category: 'Database & Data',
    proficiency: 80,
    accentColor: '#fbbf24',
  },
  {
    id: 'mysql',
    name: 'MYSQL',
    icon: '/Images/mysql.svg',
    category: 'Database & Data',
    proficiency: 89,
    accentColor: '#0ea5e9',
  },
];

/**
 * All 4 certificate groups and 22 PDFs preserved verbatim from the original portfolio.
 */
export const CERTIFICATES_DATA: CertificateGroup[] = [
  {
    id: 'infosys',
    issuer: 'Infosys',
    description:
      'Earned multiple certificates in web development and programming from Infosys Springboard.',
    coverImage: '/Images/infosys.webp',
    fallbackImage: '/Images/infosys.jpg',
    certificates: [
      {
        id: 'infosys-angular',
        title: 'Angular',
        fileName: 'Angular.pdf',
        fileUrl: '/Images/infosys/Angular.pdf',
      },
      {
        id: 'infosys-agile',
        title: 'Agile Scrum in Practice',
        fileName: 'AgileScruminPractice.pdf',
        fileUrl: '/Images/infosys/AgileScruminPractice.pdf',
      },
      {
        id: 'infosys-python',
        title: 'Basic Python',
        fileName: 'BasicPython.pdf',
        fileUrl: '/Images/infosys/BasicPython.pdf',
      },
      {
        id: 'infosys-bootstrap4',
        title: 'Bootstrap 4',
        fileName: 'Bootstrap4.pdf',
        fileUrl: '/Images/infosys/Bootstrap4.pdf',
      },
      {
        id: 'infosys-css3',
        title: 'CSS3',
        fileName: 'CSS3.pdf',
        fileUrl: '/Images/infosys/CSS3.pdf',
      },
      {
        id: 'infosys-email',
        title: 'Email Writing Skills',
        fileName: 'EmailWritingSkills.pdf',
        fileUrl: '/Images/infosys/EmailWritingSkills.pdf',
      },
      {
        id: 'infosys-presentation',
        title: 'High Impact Presentation',
        fileName: 'HighImpactPresentation.pdf',
        fileUrl: '/Images/infosys/HighImpactPresentation.pdf',
      },
      {
        id: 'infosys-html5',
        title: 'HTML5',
        fileName: 'HTML5.pdf',
        fileUrl: '/Images/infosys/HTML5.pdf',
      },
      {
        id: 'infosys-java-lang',
        title: 'Java Language Features',
        fileName: 'JavaLanguageFeatures.pdf',
        fileUrl: '/Images/infosys/JavaLanguageFeatures.pdf',
      },
      {
        id: 'infosys-java-fund',
        title: 'Java Programming Fundamentals',
        fileName: 'JavaProgrammingFundamentals.pdf',
        fileUrl: '/Images/infosys/JavaProgrammingFundamentals.pdf',
      },
      {
        id: 'infosys-js',
        title: 'JavaScript',
        fileName: 'JavaScript.pdf',
        fileUrl: '/Images/infosys/JavaScript.pdf',
      },
      {
        id: 'infosys-time',
        title: 'Time Management',
        fileName: 'TimeManagement.pdf',
        fileUrl: '/Images/infosys/TimeManagement.pdf',
      },
      {
        id: 'infosys-javase8',
        title: 'Java SE 8 Features',
        fileName: 'JavaSE8Features.pdf',
        fileUrl: '/Images/infosys/JavaSE8Features.pdf',
      },
      {
        id: 'infosys-twitter-bootstrap',
        title: 'Twitter Bootstrap',
        fileName: 'TwitterBootstrap.pdf',
        fileUrl: '/Images/infosys/TwitterBootstrap.pdf',
      },
      {
        id: 'infosys-ts',
        title: 'TypeScript',
        fileName: 'TypeScript.pdf',
        fileUrl: '/Images/infosys/TypeScript.pdf',
      },
    ],
  },
  {
    id: 'microsoft',
    issuer: 'Microsoft',
    description:
      'Certified in cloud computing, data analysis, and software fundamentals by Microsoft Learn.',
    coverImage: '/Images/Microsoft.webp',
    fallbackImage: '/Images/Microsoft.jpg',
    certificates: [
      {
        id: 'microsoft-cert',
        title: 'Microsoft Learn Certificate',
        fileName: 'Microsoft.pdf',
        fileUrl: '/Images/microsoft/Microsoft.pdf',
      },
    ],
  },
  {
    id: 'cisco',
    issuer: 'Cisco',
    description:
      'Completed certifications in networking, cybersecurity, and IoT from Cisco Networking Academy.',
    coverImage: '/Images/cisco.webp',
    fallbackImage: '/Images/cisco.jpg',
    certificates: [
      {
        id: 'cisco-cert1',
        title: 'Cisco Certificate 1',
        fileName: 'certificate1.pdf',
        fileUrl: '/Images/cisco/certificate1.pdf',
      },
      {
        id: 'cisco-cert2',
        title: 'Cisco Certificate 2',
        fileName: 'certificate2.pdf',
        fileUrl: '/Images/cisco/certificate2.pdf',
      },
    ],
  },
  {
    id: 'more',
    issuer: 'More',
    description:
      'Completed certifications in networking, cybersecurity, and IoT from Cisco Networking Academy.',
    coverImage: '/Images/more.webp',
    fallbackImage: '/Images/more.jpg',
    certificates: [
      {
        id: 'more-aiml-1',
        title: 'AI / ML (1)',
        fileName: 'AIML(1).pdf',
        fileUrl: '/Images/more/AIML(1).pdf',
      },
      {
        id: 'more-aiml-2',
        title: 'AI / ML (2)',
        fileName: 'AIML(2).pdf',
        fileUrl: '/Images/more/AIML(2).pdf',
      },
      {
        id: 'more-gatim',
        title: 'Gatim Certificate',
        fileName: 'Gatim.pdf',
        fileUrl: '/Images/more/Gatim.pdf',
      },
      {
        id: 'more-ios-swift',
        title: 'iOS Using Swift',
        fileName: 'IOSUsingSwift.pdf',
        fileUrl: '/Images/more/IOSUsingSwift.pdf',
      },
    ],
  },
];
