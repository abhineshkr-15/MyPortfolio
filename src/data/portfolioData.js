export const personalData = {
  name: "Abhinesh K Ramesh",
  role: "Aspiring AI Engineer | Full Stack Developer",
  photo: "/profile.jpg",
  aboutPhoto: "/about-profile.jpg",
  tagline: "Building intelligent AI-driven applications, scalable full-stack web systems, and decentralized solutions with cutting-edge tech.",
  location: "Kannur, Kerala, India - 670003",
  phone: "+91 9074583691",
  email: "abhineshramesh007@gmail.com",
  linkedin: "https://linkedin.com/in/abhinesh-k-ramesh-32686a253",
  github: "https://github.com/abhineshkr-15",
  status: "Open for AI Engineer & Full Stack Roles",
  bio: "Computer Science graduate and MCA student with hands-on full stack development experience and a growing foundation in AI and cloud-based development. Completed a national workshop on Applied Machine Learning & Deep Learning and AWS training on spec-driven development, alongside practical project experience building intelligent web applications, AI tools, and a blockchain-based payment platform.",
  stats: [
    { label: "Degree Program", value: "MCA Candidate", detail: "Kannur University (7.82 CGPA)" },
    { label: "Core Expertise", value: "AI + Full Stack", detail: "Python, React, Node, Web3" },
    { label: "Projects Built", value: "5+ Major Apps", detail: "AI, Blockchain, Web Systems" },
    { label: "Certifications", value: "AI & AWS Trained", detail: "Applied ML/DL & Spec-Driven AWS" }
  ]
};

export const skillCategories = [
  { id: "all", label: "All Skills" },
  { id: "ai", label: "AI & Machine Learning" },
  { id: "web", label: "Web & Full Stack" },
  { id: "languages", label: "Languages & DB" },
  { id: "blockchain", label: "Blockchain & Tools" }
];

export const skills = [
  // Languages & DB
  { name: "Python", category: "languages", categoryLabel: "Language", level: 90, icon: "Code2", highlight: "AI/ML, Data Processing & Scripts" },
  { name: "JavaScript", category: "languages", categoryLabel: "Language", level: 92, icon: "FileCode2", highlight: "ES6+, Async JS & Web Logic" },
  { name: "TypeScript", category: "languages", categoryLabel: "Language", level: 85, icon: "FileCode", highlight: "Type-safe Frontends & Interfaces" },
  { name: "C++", category: "languages", categoryLabel: "Language", level: 80, icon: "Cpu", highlight: "Algorithms & Systems Fundamentals" },
  { name: "SQL", category: "languages", categoryLabel: "Database", level: 88, icon: "Database", highlight: "Relational Queries & Schemas" },
  
  // Web & Full Stack
  { name: "React.js", category: "web", categoryLabel: "Frontend", level: 92, icon: "Atom", highlight: "Component Architecture & Hooks" },
  { name: "Node.js", category: "web", categoryLabel: "Backend", level: 88, icon: "Server", highlight: "REST APIs & Express Backends" },
  { name: "HTML5 & CSS3", category: "web", categoryLabel: "Frontend", level: 95, icon: "Layout", highlight: "Responsive & Modern Aesthetics" },
  { name: "Vite", category: "web", categoryLabel: "Tooling", level: 90, icon: "Zap", highlight: "Fast Bundling & Modern Workflows" },
  
  // Databases
  { name: "MongoDB", category: "languages", categoryLabel: "Database", level: 86, icon: "Database", highlight: "NoSQL Collections & Aggregation" },
  { name: "MySQL", category: "languages", categoryLabel: "Database", level: 88, icon: "Database", highlight: "Relational DB Design & Indexing" },
  { name: "PostgreSQL", category: "languages", categoryLabel: "Database", level: 82, icon: "Database", highlight: "ACID Transactions & Complex Queries" },

  // AI & ML
  { name: "Applied Machine Learning", category: "ai", categoryLabel: "AI Core", level: 85, icon: "BrainCircuit", highlight: "Classification, Embeddings & Vectors" },
  { name: "Deep Learning Fundamentals", category: "ai", categoryLabel: "AI Core", level: 80, icon: "Brain", highlight: "Neural Networks & Feature Extraction" },
  { name: "Natural Language Processing", category: "ai", categoryLabel: "AI Core", level: 85, icon: "MessageSquareCode", highlight: "Document Synthesis & Semantic Match" },

  // Blockchain & Tools
  { name: "Ethereum & Smart Contracts", category: "blockchain", categoryLabel: "Web3", level: 82, icon: "ShieldCheck", highlight: "Solidity & Decentralized Logic" },
  { name: "Web3.js", category: "blockchain", categoryLabel: "Web3", level: 80, icon: "Globe", highlight: "dApp Frontend-Blockchain Integration" },
  { name: "Git & GitHub", category: "blockchain", categoryLabel: "DevOps", level: 92, icon: "GitBranch", highlight: "Version Control & Collaboration" },
  { name: "Docker", category: "blockchain", categoryLabel: "DevOps", level: 78, icon: "Container", highlight: "Containerized Deployments" },
  { name: "AWS (Basic)", category: "blockchain", categoryLabel: "Cloud", level: 78, icon: "Cloud", highlight: "Cloud Infrastructure & Spec-Driven Dev" }
];

export const projects = [
  {
    id: "ai-doc-qa",
    title: "AI-Powered Document Q&A Assistant",
    subtitle: "Knowledge Assistant for PDF, MD, & TXT Files",
    category: "ai",
    tech: ["React", "TypeScript", "Vite", "AI Synthesis", "NLP"],
    summary: "Built an intelligent Document Q&A Knowledge Assistant that enables users to upload PDF, Markdown, and TXT documents and ask natural language questions with precise synthesis.",
    description: "Designed for seamless document intelligence, this application processes uploaded context files (PDF, MD, TXT) and allows users to query information via natural language processing. Features clean ChatGPT-style response synthesis, instant context retrieval, and structured insights.",
    features: [
      "Multi-format file upload support (PDF, Markdown, TXT)",
      "Natural language document synthesis engine",
      "ChatGPT-style clean output formatting without noise",
      "Instant query responses with document context highlighting",
      "Modern fast UI powered by React, TypeScript, and Vite"
    ],
    github: "https://github.com/abhineshkr-15",
    demo: "#",
    featured: true,
    badge: "AI Featured"
  },
  {
    id: "cinemood-ai",
    title: "CineMood AI Engine",
    subtitle: "Intelligent Emotion & Mood Movie Recommender",
    category: "ai",
    tech: ["React", "Node.js", "AI Embeddings", "Cosine Similarity", "Glassmorphism UI"],
    summary: "AI-powered movie recommendation platform leveraging natural language mood parsing, vector similarity matching, and personalized AI explanations.",
    description: "CineMood AI transforms movie discovery by analyzing user emotional prompts. It computes multidimensional vector embeddings and cosine similarity against a curated movie dataset to deliver tailored recommendations with AI explanations and interactive mood presets.",
    features: [
      "Natural language emotion & prompt parsing",
      "Vector embeddings & cosine similarity matching",
      "Personalized AI justification engine for recommendations",
      "Interactive Dark Glassmorphic UI with Mood Roulette",
      "Watchlist, bookmarking, and dynamic genre filtering"
    ],
    github: "https://github.com/abhineshkr-15",
    demo: "#",
    featured: true,
    badge: "AI Recommendation"
  },
  {
    id: "paysphere",
    title: "PaySphere — Blockchain Payment Ecosystem",
    subtitle: "Decentralized Smart Contract Transactions",
    category: "blockchain",
    tech: ["Ethereum", "Web3.js", "Smart Contracts", "PoW/PoS", "Solidity"],
    summary: "Decentralized payment platform enabling direct, peer-to-peer user-to-merchant cryptocurrency transactions executed securely via Ethereum smart contracts.",
    description: "PaySphere eliminates intermediaries by leveraging Ethereum smart contracts to ensure transparent, automated, and tamper-proof user-to-merchant payments. Integrated Web3.js to enable wallet connection and real-time transaction tracking.",
    features: [
      "Direct user-to-merchant payment smart contracts",
      "Automated escrow and instant transaction settlement",
      "Web3 wallet connection (MetaMask / Web3 provider)",
      "Transparent block verification & audit trail",
      "Responsive dApp interface for payment processing"
    ],
    github: "https://github.com/abhineshkr-15",
    demo: "#",
    featured: true,
    badge: "Web3 & Blockchain"
  },
  {
    id: "hr-management",
    title: "HR Management App",
    subtitle: "Interactive Employee Workflow Platform",
    category: "web",
    tech: ["React.js", "Node.js", "MongoDB", "Express", "REST APIs"],
    summary: "Full-stack human resource management web application designed to manage employee records, attendance, payroll workflows, and organizational structures.",
    description: "Built for enterprise efficiency, this application provides administrators with real-time employee data dashboards, role-based access control, automated workflow updates, and secure database persistence using MongoDB.",
    features: [
      "Comprehensive employee profiles & department mapping",
      "Secure authentication & role-based access control",
      "Interactive attendance & workflow management",
      "RESTful API integration with MongoDB storage",
      "Clean dashboard visualization with filter options"
    ],
    github: "https://github.com/abhineshkr-15",
    demo: "#",
    featured: false,
    badge: "Full Stack"
  },
  {
    id: "campus-arts-fest",
    title: "Campus Arts Fest Website",
    subtitle: "Live Event Portal & Results Engine",
    category: "web",
    tech: ["HTML5", "CSS3", "JavaScript", "React.js"],
    summary: "Responsive web application built for an annual university campus arts festival, providing real-time event schedules, participant registration, and live score updates.",
    description: "Engineered to handle high campus traffic, this platform featured dynamic event listings, venue schedules, instant score publish notifications, and a responsive interface crafted for mobile and desktop viewers.",
    features: [
      "Live event results & leaderboard updates",
      "Category-wise competition schedules & venues",
      "Student participation management interface",
      "Ultra-responsive fast rendering layout",
      "Interactive media gallery & announcement ticker"
    ],
    github: "https://github.com/abhineshkr-15",
    demo: "#",
    featured: false,
    badge: "Web Portal"
  },
  {
    id: "dwija-events",
    title: "Dwija Events Platform",
    subtitle: "Comprehensive Event Management Web App",
    category: "web",
    tech: ["React.js", "Node.js", "MySQL", "Express"],
    summary: "End-to-end event management web application handling event scheduling, attendee registrations, ticketing data, and automated email/SMS updates.",
    description: "Developed during experience at Dwija Robotics and Software, this solution streamlined complex event planning with relational database integration in MySQL and a intuitive React management portal.",
    features: [
      "Event scheduling, category tagging & ticket management",
      "Automated registration processing & database storage",
      "Relational schema design with MySQL optimization",
      "Responsive administrative & user portal interfaces"
    ],
    github: "https://github.com/abhineshkr-15",
    demo: "#",
    featured: false,
    badge: "Enterprise Web"
  }
];

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Dwija Robotics and Software",
    period: "Professional Internship & Production Projects",
    location: "Kerala, India",
    type: "Industry Work Experience",
    highlights: [
      "Actively participated in the architecture, design, and development of web-based software solutions.",
      "Contributed across frontend and backend stacks, including database management, query optimization, and secure user authentication.",
      "Handled REST API integrations and built responsive, production-ready web applications deployed for client requirements."
    ],
    skills: ["React.js", "Node.js", "MySQL", "REST APIs", "Authentication", "UI/UX"]
  }
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Kannur University Campus, Mangattuparamba, Kannur",
    period: "2024 – 2026",
    grade: "CGPA: 7.82",
    details: "Specializing in Advanced Software Engineering, Cloud Computing, Database Management, and Applied Artificial Intelligence."
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "Mahatma Gandhi College, Iritty",
    period: "2020 – 2023",
    grade: "CGPA: 7.021",
    details: "Foundational Computer Science curriculum covering Data Structures, Algorithms, OOP, Operating Systems, and Database Systems."
  },
  {
    degree: "Higher Secondary Education (12th, CBSE)",
    institution: "Central Board of Secondary Education",
    period: "Completed",
    grade: "70.2%",
    details: "Science Stream with Mathematics & Computer Science."
  },
  {
    degree: "Secondary School Education (10th, CBSE)",
    institution: "Central Board of Secondary Education",
    period: "Completed",
    grade: "75.4%",
    details: "Core Academics with distinction in Science and Mathematics."
  }
];

export const certifications = [
  {
    title: "National Workshop on Applied Machine Learning & Deep Learning",
    issuer: "Two-Day Intensive National Workshop",
    description: "Hands-on immersion in ML model development, feature engineering, neural network architectures, and deep learning workflows.",
    icon: "BrainCircuit",
    date: "Certified"
  },
  {
    title: "AWS Training & Certification — Spec-Driven Development with Kiro",
    issuer: "AWS & Spec-Driven Dev Program",
    description: "Cloud-native architectural principles, AWS cloud service fundamentals, and specification-driven application engineering practices.",
    icon: "CloudCheck",
    date: "Certified"
  }
];

export const aiKnowledgeBase = [
  {
    keywords: ["who", "about", "bio", "background", "profile"],
    answer: "Abhinesh K Ramesh is a Computer Science graduate and MCA student at Kannur University (CGPA 7.82). He specializes in AI Engineering and Full Stack Web Development (Python, React, Node, Web3, ML & Deep Learning)."
  },
  {
    keywords: ["skills", "tech", "stack", "languages", "python"],
    answer: "Abhinesh's top tech stack includes Python, JavaScript, TypeScript, C++, SQL, React.js, Node.js, MongoDB, MySQL, PostgreSQL, Ethereum Web3.js, Applied Machine Learning, Docker, and AWS."
  },
  {
    keywords: ["projects", "ai project", "cinemood", "document", "paysphere"],
    answer: "Key featured projects: 1) AI-Powered Document Q&A (PDF/MD synthesis in React/TS), 2) CineMood AI Engine (Emotion-based movie recommender with vector embeddings), 3) PaySphere (Ethereum Web3 smart contract payment system), and 4) HR Management App."
  },
  {
    keywords: ["experience", "work", "job", "dwija", "internship"],
    answer: "Abhinesh worked as a Full Stack Developer at Dwija Robotics and Software, building production-ready web solutions, database architectures, and REST API integrations."
  },
  {
    keywords: ["education", "mca", "university", "college", "degree", "cgpa"],
    answer: "Abhinesh is pursuing MCA at Kannur University (2024-2026, 7.82 CGPA) and holds a B.Sc. in Computer Science from M.G. College Iritty (7.021 CGPA)."
  },
  {
    keywords: ["contact", "email", "phone", "linkedin", "hire", "available"],
    answer: "You can reach Abhinesh via email at abhineshramesh007@gmail.com or phone +91 9074583691. He is open for AI Engineer & Full Stack roles!"
  }
];
