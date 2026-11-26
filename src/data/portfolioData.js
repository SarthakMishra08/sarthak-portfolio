export const personalData = {
  name: "Sarthak Mishra",
  tagline: "CSE Student | Aspiring Web Developer",
  college: "Maulana Azad National Institute of Technology (MANIT), Bhopal, India",
  shortCollege: "MANIT Bhopal",
  degree: "Bachelor of Technology (B.Tech)",
  branch: "Computer Science and Engineering (CSE)",
  year: "First Year",
  batch: "2026–2030",
  graduationYear: "2030",
  location: "Bhopal, Madhya Pradesh, India",
  email: "imsarthak2008@gmail.com",
  github: "https://github.com/SarthakMishra08",
  linkedin: "https://www.linkedin.com/in/sarthak-mishra-511088425/",
  avatar: "/src/assets/profile.jpg",
  
  about: [
    "Hi, I'm Sarthak Mishra, a first-year Computer Science and Engineering student at MANIT Bhopal, passionate about software development, web technologies and emerging technologies.",
    "I enjoy exploring different technical domains, learning new technologies and solving real-world problems through hands-on projects.",
    "I am continuously improving my programming and development skills through practical learning, coding competitions and hackathons.",
    "I believe in learning by building, experimenting with new technologies and continuously improving myself."
  ],

  highlights: [
    { label: "Institution", value: "MANIT Bhopal", detail: "Institute of National Importance (NIT)" },
    { label: "Degree & Major", value: "B.Tech CSE", detail: "Class of 2026 – 2030" },
    { label: "Class 10 Score", value: "93.6%", detail: "Academic Distinction" },
    { label: "Class 12 Score", value: "77.0%", detail: "Senior Secondary (Science)" }
  ]
};

export const skillsData = {
  established: [
    {
      name: "C Programming",
      level: "Core Foundation",
      category: "Systems & Computational Logic",
      description: "Structured programming, pointer arithmetic, memory management, algorithmic data structures, and terminal applications.",
      iconName: "Terminal",
      color: "from-blue-500/20 to-cyan-500/10",
      borderColor: "border-blue-500/30",
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20"
    },
    {
      name: "Python Programming",
      level: "Core Foundation",
      category: "Scripting & Problem Solving",
      description: "Object-oriented scripting, algorithmic problem solving, automation routines, data structure implementations, and mathematical computing.",
      iconName: "FileCode",
      color: "from-amber-500/20 to-yellow-500/10",
      borderColor: "border-amber-500/30",
      badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20"
    },
    {
      name: "HTML5",
      level: "Core Foundation",
      category: "Semantic Web Structure",
      description: "Semantic layouts, accessibility (a11y) standards, modern document hierarchy, forms, audio/video integration, and SEO best practices.",
      iconName: "Globe",
      color: "from-orange-500/20 to-red-500/10",
      borderColor: "border-orange-500/30",
      badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/20"
    },
    {
      name: "CSS3",
      level: "Core Foundation",
      category: "Styling & Responsive Layouts",
      description: "Modern Flexbox, CSS Grid architectures, responsive media queries, CSS variables, subtle keyframe animations, and glassmorphism styling.",
      iconName: "Palette",
      color: "from-sky-500/20 to-indigo-500/10",
      borderColor: "border-sky-500/30",
      badgeColor: "bg-sky-500/10 text-sky-400 border-sky-500/20"
    }
  ],
  inProgress: [
    {
      name: "JavaScript",
      level: "Actively Learning",
      status: "In Progress",
      category: "Web Interactivity & ES6+",
      description: "Currently mastering modern ES6+ syntax, asynchronous programming (Promises & async/await), DOM tree manipulation, event handling, and modern functional patterns.",
      iconName: "Zap",
      color: "from-yellow-500/20 to-amber-500/10",
      borderColor: "border-yellow-500/30",
      badgeColor: "bg-yellow-500/10 text-yellow-300 border-yellow-500/30",
      learningPoints: [
        "DOM manipulation & interactive UI flows",
        "Asynchronous JavaScript & Fetch APIs",
        "ES6+ module syntax, closures, and higher-order functions"
      ]
    }
  ]
};

export const educationData = [
  {
    institution: "Maulana Azad National Institute of Technology (MANIT)",
    location: "Bhopal, Madhya Pradesh",
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science and Engineering (CSE)",
    period: "2026 – 2030",
    statusBadge: "Currently Pursuing • 1st Year",
    isCurrent: true,
    highlights: [
      "Prestigious Institute of National Importance under the Ministry of Education, Government of India.",
      "Comprehensive curriculum focusing on programming methodology, discrete structures, digital logic, and foundational computing sciences.",
      "Engaged in technical clubs, hackathon brainstorming teams, and algorithmic problem-solving communities."
    ]
  },
  {
    institution: "Senior Secondary School (CBSE)",
    location: "India",
    degree: "Class 12 (Higher Secondary)",
    branch: "Science Stream (PCM)",
    score: "77%",
    period: "Completed",
    statusBadge: "Score: 77.0%",
    isCurrent: false,
    highlights: [
      "Rigorous coursework in Physics, Chemistry, and Mathematics.",
      "Cultivated deep analytical thinking, quantitative problem solving, and scientific inquiry."
    ]
  },
  {
    institution: "Secondary School (CBSE)",
    location: "India",
    degree: "Class 10 (Secondary School)",
    branch: "General Sciences & Mathematics",
    score: "93.6%",
    period: "Completed",
    statusBadge: "Distinction: 93.6%",
    isCurrent: false,
    highlights: [
      "Attained 93.6% academic distinction across core subjects.",
      "Strong foundation built in mathematics, logical reasoning, and introductory computer applications."
    ]
  }
];

export const achievementsData = [
  {
    id: 1,
    title: "MANIT Coding Competitions",
    subtitle: "Departmental & Campus-wide Programming Contests",
    organization: "MANIT Bhopal",
    year: "2026",
    category: "Competitive Programming",
    iconName: "Trophy",
    accentColor: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10",
    description: "Participated in competitive programming contests organized at MANIT Bhopal. Solved algorithmic problems under timed constraints utilizing foundational knowledge of C and Python.",
    takeaways: [
      "Tested speed and code optimization in algorithmic challenges",
      "Applied foundational concepts of loops, arrays, pointers, and memory constraints",
      "Gained valuable experience competing with peers in a high-caliber NIT environment"
    ]
  },
  {
    id: 2,
    title: "Smart India Hackathon 2026",
    subtitle: "Nationwide Innovation Initiative",
    organization: "Ministry of Education Innovation Cell & AICTE",
    year: "2026",
    category: "National Hackathon",
    iconName: "Award",
    accentColor: "border-purple-500/40 text-purple-400 bg-purple-500/10",
    description: "Participated in Smart India Hackathon (SIH) 2026, working in a multidisciplinary student team to tackle real-world problem statements through innovative technological ideation.",
    takeaways: [
      "Collaborated in team discussions to break down complex institutional problem statements",
      "Explored architectural approaches integrating software workflows and emerging technologies",
      "Strengthened presentation, rapid ideation, and collaborative engineering mindset"
    ]
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Student Record Management System",
    category: "C Programming & File Systems",
    description: "A comprehensive console application developed in C for managing academic records. Employs structures, file handling (binary I/O), search algorithms, and structured input validation.",
    tech: ["C Language", "File I/O", "Data Structures", "CLI"],
    highlights: ["Custom record sorting", "Persistent binary file storage", "Input validation routines"],
    githubUrl: "https://github.com/SarthakMishra08",
    featured: true
  },
  {
    id: 2,
    title: "Python Data & Automation Utilities",
    category: "Python Development",
    description: "A suite of modular Python scripts engineered for data manipulation, file organization automation, and algorithmic puzzle solutions with clean modular architecture.",
    tech: ["Python 3", "Automation", "Algorithms", "File Handling"],
    highlights: ["Scripted file organizing routines", "Algorithmic benchmark testbed", "Clean PEP-8 structure"],
    githubUrl: "https://github.com/SarthakMishra08",
    featured: true
  },
  {
    id: 3,
    title: "Personal Developer Portfolio",
    category: "Modern Web Development",
    description: "The portfolio website you are viewing: architected with React, Tailwind CSS, Lucide icons, responsive layout, dark neon visual hierarchy, and accessible components.",
    tech: ["React", "Tailwind CSS", "JavaScript", "Vite"],
    highlights: ["Custom 4:5 authentic portrait frame", "Zero external UI dependencies", "Ultra-fast load time"],
    githubUrl: "https://github.com/SarthakMishra08",
    featured: true
  }
];
