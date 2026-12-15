import { 
  Project, 
  Experience, 
  Education, 
  Certification, 
  Achievement, 
  SkillCategory, 
  StatItem 
} from '../types';

export const personalInfo = {
  name: "Vuddemarri Chandra Vamshi",
  fullName: "Vuddemarri Chandra Vamshi",
  title: "CSE (AI & ML) Student & Full-Stack Developer",
  targetRoles: ["Full-Stack Developer", "Software Engineer", "AI & ML Engineer", "Frontend Specialist"],
  location: "Hyderabad, Telangana, India",
  email: "chandravamshi0306@gmail.com",
  phone: "+91 91216 74822",
  github: "https://github.com/vamshi-9967",
  linkedin: "https://www.linkedin.com/in/vamshi9967",
  portfolio: "https://github.com/vamshi-9967",
  resumePath: "/assets/resume.pdf",
  portraitImage: "/assets/portrait.jpg",
  greeting: "Hello World, I'm",
  shortBio: "Final-year Computer Science & Engineering (AI & ML) undergraduate at St. Peter's Engineering College. Specializing in high-performance React frontends, robust RESTful architectures, and applied machine learning models.",
  aboutMe: `I am a final-year B.Tech student in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at St. Peter's Engineering College, Hyderabad (CGPA: 8.94 / 10.00).

My technical journey started with a Diploma in Electronics and Communication Engineering (ECE) from Holy Mary Institute of Technology and Science (CGPA: 8.12 / 10.00), where I engineered automated dual-axis solar tracking hardware. This unique hardware-software foundation gives me deep insight into both low-level algorithmic logic and high-level full-stack architectures.

Through intensive industry internships at Mobomo India, UptoSkills, and Resolute Skyquad Electronics, I have designed modular React.js UI systems, integrated RESTful APIs, optimized SEO and page load latency, and deployed production-ready applications to Vercel with zero downtime.

Beyond engineering, I actively serve as a Student Volunteer with the Computer Society of India (CSI) College Chapter, supporting technical engagement, student collaboration, and professional development initiatives.`,
};

// 100% Verified factual statistics derived directly from Vamshi's resume:
export const heroStats: StatItem[] = [
  {
    id: "cgpa",
    label: "B.Tech CGPA",
    value: "8.94",
    icon: "GraduationCap",
    description: "St. Peter's Engineering College",
  },
  {
    id: "internships",
    label: "Industry Internships",
    value: "3",
    icon: "Briefcase",
    description: "Mobomo, UptoSkills, Skyquad",
  },
  {
    id: "projects",
    label: "Flagship Projects",
    value: "2",
    icon: "CodeXml",
    description: "HRMS & Dual-Axis Solar Tracker",
  },
  {
    id: "certifications",
    label: "Verified Credentials",
    value: "3",
    icon: "Award",
    description: "EduSkills & UptoSkills",
  },
];

export const techStackBadges = [
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "HTML5 / CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
  { name: "NumPy / Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
];

export const projectsData: Project[] = [
 {
    id: "solar-tracker",
    title: "Automatic Solar Tracking Device (Diploma Major Project)",
    category: "Hardware / IoT",
    period: "Mar 2023 – Apr 2023",
    description: "Automated dual-axis solar tracking system designed to align photovoltaic panels dynamically with incident sunlight in real-time.",
    longDescription: "Diploma Major Project completed at Holy Mary Institute of Technology and Science. Designed and engineered an automated dual-axis solar tracking system to dynamically align photovoltaic panels with incident sunlight using LDR sensor arrays, DC gear motors, and an LM324 Op-Amp comparator circuit.",
    image: "/assets/projects/solar-tracker.png",
    tags: ["Solar Panel", "LDR Sensors", "DC Motors", "PLC", "LM324 Op-Amp IC"],
    github: "https://github.com/vamshi-9967",
    live: "https://drive.google.com/file/d/1Ep-j5x89prbVUvlOyEvRXBZMslkdbedh/view?usp=sharing",
    video: "https://drive.google.com/file/d/1Ep-j5x89prbVUvlOyEvRXBZMslkdbedh/view?usp=sharing",
    featured: true,
    problemStatement: "Static solar panels experience substantial power harvest losses throughout the day due to changing angles of sunlight incidence, reducing overall energy efficiency.",
    solutionArchitecture: "Integrated an analog comparator feedback loop: a dual array of Light Dependent Resistors (LDR) continuously senses light lux differentials, feeding signals to an LM324 Op-Amp comparator circuit that triggers DC gear motor controllers along azimuth and elevation axes.",
    myRole: "Lead Hardware Engineer & Circuit Designer — breadboarding, comparator calibration, precision soldering, motor driver integration, and live voltage harvest testing.",
    keyOutcomes: [
      "Engineered automated dual-axis solar tracking hardware dynamically following incident sunlight",
      "Measurably boosted energy harvesting efficiency compared to static panels",
      "Delivered a stable, regulated output suitable for battery charging circuits",
    ],
    highlights: [
      "Engineered an automated dual-axis solar tracking system designed to align photovoltaic panels dynamically with incident sunlight",
      "Integrated an array of LDR sensors, DC gear motors, and an LM324 Op-Amp comparator circuit to monitor lux thresholds and drive panel orientation",
      "Boosted energy harvesting efficiency compared to static panels, delivering a steady, regulated output for battery charging circuits",
    ],
  },
  {
    id: "hrms",
    title: "HRMS — Human Resource Management System",
    category: "Full Stack",
    period: "Jun 2025 – Sep 2025",
    description: "Scalable enterprise HRMS web application streamlining employee onboarding, attendance tracking, and internal team collaboration.",
    longDescription: "Engineered and deployed an enterprise-grade HRMS web application during an intensive 3-month engineering internship at UptoSkills. Designed modular interactive dashboards, employee directory governance, automated attendance tracking, and real-time team collaboration pipelines.",
    image: "/assets/projects/hrms.png",
    tags: ["React.js", "HTML5", "CSS3", "Bootstrap", "React Icons", "Vercel", "REST APIs"],
    github: "https://github.com/vamshi-9967/HRMS-WEBSITE",
    live: "https://github.com/vamshi-9967/HRMS-WEBSITE",
    featured: true,
    problemStatement: "Small-to-medium enterprise teams often struggle with fragmented employee management tools, leading to delayed onboarding, untracked attendance, and disconnected communication channels.",
    solutionArchitecture: "Engineered a unified single-page React application leveraging component-driven state architecture, responsive Bootstrap grid layouts, and modular feature silos (Directory, Events, Attendance, Messaging).",
    myRole: "Web Development Intern at UptoSkills — contributed to UI component architecture, interactive dashboard development, sprint reviews, and live Vercel CI/CD deployment.",
    keyOutcomes: [
      "Built and deployed scalable HRMS web application on Vercel with zero-downtime releases",
      "Architected 7 core modular features: Interactive Dashboard, Employee Directory, Activity Feed, Recognition, Events, Real-time Chat, and Profile Management",
      "Earned verified Internship Completion Certificate from UptoSkills upon successful technical delivery",
      "Delivered 100% responsive user experience across both desktop and mobile viewports",
    ],
    highlights: [
      "Built and deployed a scalable HRMS web application streamlining employee onboarding, attendance tracking, and internal team collaboration",
      "Architected core modular features: Interactive Dashboard, Employee Directory, Activity Feed, Recognition, Events, Real-time Chat, and Profile Management",
      "Leveraged React.js component architecture, Bootstrap grid systems, and React Icons to deliver an intuitive user experience across mobile and desktop",
      "Awarded official Certificate of Completion by UptoSkills for high-performance milestone deliveries",
    ],
  },
  
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "JavaScript (ES6+)", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    ],
  },
  {
    title: "Web Technologies & Frontend",
    skills: [
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
      { name: "Responsive Web Design" },
    ],
  },
  {
    title: "Libraries & ML Frameworks",
    skills: [
      { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
      { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
      { name: "Scikit-learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },
      { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
      { name: "Matplotlib", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg" },
    ],
  },
  {
    title: "AI Skills",
    skills: [
      { name: "Prompt Engineering" },
    ],
  },
  {
    title: "Database Management",
    skills: [
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "DBMS" },
    ],
  },
  {
    title: "Developer Tools",
    skills: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
      { name: "Linux Commands", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
    ],
  },
  {
    title: "Cloud & Deployment",
    skills: [
      { name: "Cloud Deployment Basics" },
    ],
  },
  {
    title: "Core CS Concepts",
    skills: [
      { name: "Data Structures & Algorithms (DSA)" },
      { name: "Object-Oriented Programming (OOP)" },
      { name: "Operating Systems" },
      { name: "Computer Networks" },
    ],
  },
  {
    title: "Professional Skills",
    skills: [
      { name: "Problem Solving" },
      { name: "Debugging" },
      { name: "Code Optimization" },
      { name: "Agile Collaboration" },
      { name: "AI-Assisted Development" },
    ],
  },
];

export const experienceData: Experience[] = [
  {
    id: "mobomo",
    role: "Software Trainee",
    company: "Mobomo India",
    location: "Hyderabad, India",
    period: "May 2026 – Jun 2026",
    type: "Internship",
    description: [
      "Designed and engineered responsive business website homepages and inner navigation pages using HTML5, CSS3, and JavaScript.",
      "Collaborated with senior engineers to implement user-friendly UI/UX interfaces with cross-browser compatibility.",
      "Applied Search Engine Optimization (SEO) fundamentals and semantic markup, reducing page load latency and improving search ranking.",
      "Followed industry-standard Git version control workflows and responsive design patterns across diverse viewport sizes.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "UI/UX", "SEO", "Git"],
  },
  {
    id: "uptoskills",
    role: "Web Development Intern",
    company: "UptoSkills",
    location: "Remote / Hybrid",
    period: "Jun 2025 – Sep 2025",
    type: "Internship",
    description: [
      "Contributed to the end-to-end development of an HRMS (Human Resource Management System) web application during an intensive 3-month internship.",
      "Engineered modular, responsive UI components using React.js, HTML5, CSS3, and modern JavaScript state management.",
      "Participated in sprint reviews and code debugging, successfully completing technical milestones and earning a Certificate of Completion.",
    ],
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Git"],
    certificateUrl: "https://drive.google.com/file/d/1BTR_zxgcShH6vhLqSqFFzjGUA6628W4r/view?usp=drive_link",
  },
  {
    id: "skyquad",
    role: "Industrial Trainee (Production Line Assembly)",
    company: "Resolute Skyquad Electronics",
    location: "Hyderabad, India",
    period: "May 2023 – Jun 2023",
    type: "Industrial Training",
    description: [
      "Performed precision soldering, circuit assembly, and component integration for Fire-Boltt smartwatches under strict quality protocols.",
      "Conducted hardware functional testing, defect diagnosis, and quality control audits to ensure compliance with manufacturing standards.",
    ],
    technologies: ["Hardware Assembly", "Precision Soldering", "Testing & QA", "Circuit Diagnostics"],
    certificateUrl: "https://drive.google.com/file/d/1VIGnyvbsnMHsuPwME59AI6Yht3lpYtkU/view?usp=drive_link",
  },
];

export const educationData: Education[] = [
  {
    id: "btech",
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering (AI & ML)",
    institution: "St. Peter's Engineering College",
    location: "Hyderabad, India",
    period: "Jun 2024 – May 2027",
    grade: "CGPA: 8.94 / 10.00",
    highlights: [
      "Specialization in Artificial Intelligence & Machine Learning algorithms",
      "Hands-on development in full-stack web applications and cloud deployments",
      "Active participant in technical symposiums and national-level hackathons",
    ],
  },
  {
    id: "diploma",
    degree: "Diploma in Electronics and Communication Engineering (ECE)",
    institution: "Holy Mary Institute of Technology and Science",
    location: "Hyderabad, India",
    period: "Jul 2021 – Apr 2024",
    grade: "CGPA: 8.12 / 10.00",
    highlights: [
      "Major Project: Automatic Dual-Axis Solar Tracking System using LDR sensors & Op-Amps",
      "Strong foundation in digital electronics, embedded microcontrollers, and circuit design",
    ],
  },
  {
    id: "ssc",
    degree: "Secondary School Certificate (SSC)",
    institution: "Sri Chaitanya High School",
    location: "Hyderabad, India",
    period: "Jun 2017 – Apr 2021",
    grade: "GPA: 10.0 / 10.0",
    highlights: [
      "Achieved a perfect 10.0 GPA across all core subjects and sciences",
    ],
  },
];

export const certificationsData: Certification[] = [
  {
    id: "cert-uptoskills-web",
    title: "Web Development Internship Certificate",
    issuer: "UptoSkills",
    year: "2025",
    credentialUrl: "https://drive.google.com/file/d/1BTR_zxgcShH6vhLqSqFFzjGUA6628W4r/view?usp=drive_link",
    badge: "Verified Certificate",
  },
  {
    id: "cert-eduskills-python",
    title: "Python Full Stack Developer Virtual Internship",
    issuer: "EduSkills",
    year: "2025",
    credentialUrl: "https://drive.google.com/file/d/1F0YeXqcm8CPyj0mEbr-twEPTfWV86Lz4/view?usp=drive_link",
    badge: "Virtual Internship",
  },
  {
    id: "cert-eduskills-web",
    title: "Web Full Stack Developer Virtual Internship",
    issuer: "EduSkills",
    year: "2025",
    credentialUrl: "https://drive.google.com/file/d/1PdUiPLoB-LA7g6Z6ig8_s5QkOxgM0UjU/view?usp=drive_link",
    badge: "Virtual Internship",
  },
];

export const achievementsData: Achievement[] = [
  {
    id: "specathon",
    title: "SPECATHON 2025: National-Level Hackathon",
    organization: "National-Level Hackathon Participant",
    year: "2025",
    description: "Demonstrated rapid prototyping, algorithm design, and collaborative software development under tight competition time constraints.",
    iconName: "Trophy",
    credentialUrl: "https://drive.google.com/file/d/1DqideK0IHgMm3m86hLxxS1OE1pdYqNgo/view?usp=drive_link",
  },
  {
    id: "genai-forge",
    title: "GenAI Forge Hackathon",
    organization: "FutureSkills Prime",
    year: "2025",
    description: "Developed innovative AI-assisted applications in an intensive, competitive environment organized by FutureSkills Prime.",
    iconName: "Sparkles",
    credentialUrl: "https://drive.google.com/file/d/1TfRbtEZble5jVAKKaeREVz11pUbPsUIK/view?usp=drive_link",
  },
  {
    id: "csi-volunteer",
    title: "Student Volunteer — Computer Society of India (CSI)",
    organization: "CSI College Chapter",
    year: "2024 – Present",
    description: "Volunteered in college chapter activities supporting technical engagement, student collaboration, and professional development seminars.",
    iconName: "Users",
  },
];
