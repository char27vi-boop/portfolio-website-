export interface Project {
  id: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  description: string;
  points: string[];
  category: string;
  year: string;
  technologies: string[];
  award?: string;
  repoUrl: string;
  featured: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  grade: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  description?: string;
}

export interface ResumeData {
  name: string;
  initials: string;
  role: string;
  shortRole: string;
  location: string;
  email: string;
  phone: string;
  summary: string;
  availability: string;
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
  };
  statistics: {
    value: string;
    label: string;
    context: string;
  };
  editorialStatement: string;
  heroTagline: {
    title: string;
    subtitle: string;
    paragraph: string;
  };
  about: {
    statement: string;
    facts: {
      label: string;
      title: string;
      description: string;
    }[];
  };
  projects: Project[];
  experience: ExperienceItem[];
  skills: {
    category: string;
    items: string[];
  }[];
  education: EducationItem[];
  certifications: CertificationItem[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const resumeData: ResumeData = {
  name: "Charvi Mantri",
  initials: "CM",
  role: "Computer Science & Engineering | Applied AI/ML & Systems Researcher",
  shortRole: "Software & AI Engineer",
  location: "Surat, Gujarat, India",
  email: "char27vi@gmail.com",
  phone: "+91 7984967834",
  summary:
    "Computer Science and Engineering undergraduate at IIIT Dharwad with hands-on project experience in document intelligence, financial-news data preparation, and AI-assisted semantic communication research. Interested in software development and applied AI/ML, with experience contributing to frontend interfaces, data workflows, and collaborative hackathon projects.",
  availability: "Open for SDE & AI/ML Internships & Research Collaborations (2026)",
  socialLinks: {
    github: "https://github.com/char27vi-boop",
    linkedin: "https://www.linkedin.com/in/charvi-mantri-5b60912bb?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    email: "mailto:char27vi@gmail.com",
  },
  statistics: {
    value: "8.9",
    label: "CUMULATIVE SGPA",
    context: "IIIT Dharwad CSE (Till 4th Semester)",
  },
  editorialStatement:
    "ARCHITECTING INTELLIGENT SYSTEMS AT THE NEXUS OF DOCUMENT INTELLIGENCE, QUANT PIPELINES & 6G RESEARCH.",
  heroTagline: {
    title: "DATA INTELLIGENCE &",
    subtitle: "SYSTEMS COMPOSABILITY",
    paragraph:
      "Bridging core algorithmic foundations with agentic LLM pipelines. Engineering verifiable document validation, multi-session market impact pipelines, and bandwidth-efficient 6G semantic communications.",
  },
  about: {
    statement:
      "I develop software and applied machine learning systems that transform unstructured real-world data into verifiable, actionable computation — from dual-agent OCR validation engines to high-throughput financial time-series pipelines.",
    facts: [
      {
        label: "FACT 01 // FOCUS",
        title: "Intelligent Document Automation",
        description:
          "Architecting dual-agent classification and validation systems using RapidOCR, PyMuPDF, and low-latency LLM engines (Gemini 2.5 Flash, Groq/Llama 3.3).",
      },
      {
        label: "FACT 02 // RIGOR",
        title: "Quantitative Data Pipelines",
        description:
          "Structuring 32,000+ financial market news records with precise market-session alignment and 3-day forward excess return modeling against benchmark indices.",
      },
      {
        label: "FACT 03 // COMMUNITY",
        title: "Hackathons & Open-Source",
        description:
          "Agentica 2.0 1st Runner-Up at IIIT Sri City, GirlScript Summer of Code 2026 contributor in AI/Agents, and techno-cultural leadership at IIIT Dharwad.",
      },
    ],
  },
  projects: [
    {
      id: "01",
      title: "CLASSIFYR — Intelligent Document Classification & Validation",
      subtitle: "Agentica 2.0, IIIT Sri City Hackathon | 1st Runner-Up",
      shortDescription:
        "Autonomous two-agent document classification and validation system featuring OCR, multi-format batch ingestion, and real-time visualization canvas.",
      description:
        "Built as a two-agent workflow: a classifier identifies document types while a separate validator checks document authenticity and completeness. Contributed to the frontend results dashboard and key UI components, including a persistent document library, confidence display, visualization canvas, and dark mode.",
      points: [
        "Contributed to the frontend results dashboard and key UI components, including a persistent document library, confidence display, visualization canvas, and dark mode.",
        "Built as a two-agent workflow: a classifier identifies document types while a separate validator checks document authenticity and completeness.",
        "Supports single-file, folder, ZIP, and CSV batch inputs; document processing uses OCR and LLM-backed classification/validation, with parallel processing for throughput.",
      ],
      category: "Document Intelligence & Agentic AI",
      year: "2026",
      technologies: [
        "React",
        "Vite",
        "Flask",
        "REST APIs",
        "RapidOCR",
        "PyMuPDF",
        "Gemini 2.5 Flash",
        "Groq",
        "Llama 3.3 70B",
      ],
      award: "1st Runner-Up — Agentica 2.0 Hackathon",
      repoUrl: "https://github.com/char27vi-boop",
      featured: true,
    },
    {
      id: "02",
      title: "Financial News Sentiment & Market Impact Dataset Pipeline",
      subtitle: "Team Project | Ongoing",
      shortDescription:
        "Historical financial news and market alignment pipeline across 14 S&P 100 companies with 3-day forward excess return targets.",
      description:
        "Contributing to a workflow for preparing historical financial headlines and market data for sentiment and market-impact analysis across 14 S&P 100 companies (2019–2023). Dataset contains 32,201 labeled records using a 3-day forward excess-return target relative to SPY.",
      points: [
        "Contributing to a workflow for preparing historical financial headlines and market data for sentiment and market-impact analysis across 14 S&P 100 companies (2019–2023).",
        "Project dataset contains 32,201 labeled records using a 3-day forward excess-return target relative to SPY, with news aligned to valid market sessions based on publication time.",
        "Working on the frontend and regression/portfolio-analysis track; chronological train/validation/test periods are 2019–2021, 2022, and 2023.",
      ],
      category: "Quantitative Data & Market Workflows",
      year: "2026",
      technologies: [
        "Python",
        "Pandas",
        "NumPy",
        "yfinance",
        "Financial Data Processing",
      ],
      repoUrl: "https://github.com/char27vi-boop",
      featured: true,
    },
    {
      id: "03",
      title: "Channel-Adaptive, ROI-Aware Generative Semantic Communication for 6G Image Transmission",
      subtitle: "Research Project | Ongoing",
      shortDescription:
        "Joint optimization framework combining region-of-interest prioritization, channel-adaptive semantic encoding, and generative reconstruction under low bandwidth.",
      description:
        "Investigating a framework combining region-of-interest (ROI) prioritization, channel-adaptive semantic transmission, and generative image reconstruction under limited communication bandwidth.",
      points: [
        "Investigating a framework combining region-of-interest (ROI) prioritization, channel-adaptive semantic transmission, and generative image reconstruction under limited communication bandwidth.",
        "Reviewing recent research to define the gap and a joint objective balancing important-region distortion, semantic/perceptual quality, and communication rate.",
      ],
      category: "Wireless & Semantic Comms Research",
      year: "2026",
      technologies: [
        "Semantic Communication",
        "Generative AI",
        "6G",
        "Research Literature Review",
      ],
      repoUrl: "https://github.com/char27vi-boop",
      featured: true,
    },
    {
      id: "04",
      title: "Secure Medical Supply Cabinet",
      subtitle: "Academic Project",
      shortDescription:
        "Hardware access-control unit using Arduino UNO, optical fingerprint authentication, matrix keypad, and LCD status feedback.",
      description:
        "Worked on an access-control concept for a medical-supply cabinet using Arduino UNO, fingerprint authentication, keypad input, LCD feedback, and status LEDs.",
      points: [
        "Worked on an access-control concept for a medical-supply cabinet using Arduino UNO, fingerprint authentication, keypad input, LCD feedback, and status LEDs.",
        "Explored replacing an unreliable RFID step with a face-detection-based access step within the project's hardware constraints.",
      ],
      category: "Embedded Systems & Hardware Security",
      year: "2025",
      technologies: [
        "Arduino UNO",
        "Embedded Systems",
        "Fingerprint Sensor",
        "Keypad",
        "LCD",
      ],
      repoUrl: "https://github.com/char27vi-boop",
      featured: false,
    },
  ],
  experience: [
    {
      company: "GirlScript Summer of Code 2026",
      role: "Contributor / Mentee — AI/Agents Track",
      period: "2026",
      location: "Remote / Open Source",
      points: [
        "Selected to participate in GirlScript Summer of Code 2026 as a contributor/mentee under the AI/Agents track.",
        "Collaborating on open-source codebases, implementing agent reasoning pipelines, and submitting tested pull requests.",
        "Authoring modular utility components, API wrappers, and technical workflow documentation.",
      ],
    },
    {
      company: "Agentica 2.0 Hackathon — IIIT Sri City",
      role: "1st Runner-Up & Lead Frontend/Workflow Contributor (CLASSIFYR)",
      period: "2026",
      location: "Sri City, Andhra Pradesh",
      points: [
        "Won 1st Runner-Up for CLASSIFYR, an intelligent dual-agent document classification and verification system.",
        "Built the interactive results dashboard, persistent document library, live confidence score visualizer, and visualization canvas.",
        "Engineered end-to-end integration with OCR pipelines (RapidOCR, PyMuPDF) and LLMs (Gemini 2.5 Flash, Groq/Llama 3.3).",
      ],
    },
    {
      company: "Zeitgeist Club & Techno-Cultural Council",
      role: "Lead for College Techno-Cultural Event & Core Member",
      period: "2024 – Present",
      location: "IIIT Dharwad",
      points: [
        "Took lead for College Techno-Cultural Event; co-ordinated multiple flagship events across technical and cultural domains.",
        "Active involvement in Zeitgeist club across public speaking, parliamentary debate, literature, and event coordination.",
        "Collaborated across student teams, administration, and guest speakers to deliver seamless event execution.",
      ],
    },
  ],
  skills: [
    {
      category: "Programming",
      items: ["Java", "Python", "C++ (learning)"],
    },
    {
      category: "Web & Backend",
      items: ["HTML", "CSS", "JavaScript (learning)", "React", "Vite", "Flask", "REST APIs"],
    },
    {
      category: "AI/ML & Document Processing",
      items: [
        "LLM-based Workflows",
        "Gemini 2.5 Flash",
        "Groq (Llama 3.3 70B)",
        "RapidOCR",
        "PyMuPDF",
        "Document Classification",
        "Validation Pipelines",
        "Foundational NLP/ML",
      ],
    },
    {
      category: "Data & Finance",
      items: [
        "Pandas",
        "NumPy",
        "Financial-News Labeling",
        "Excess Returns",
        "Market-Session Alignment",
        "yfinance",
      ],
    },
    {
      category: "Tools & APIs",
      items: [
        "Git",
        "GitHub",
        "Postman",
        "Jupyter Notebook",
        "Google Colab",
      ],
    },
    {
      category: "Research & Core Concepts",
      items: [
        "Generative AI",
        "Semantic Communication",
        "ROI-Aware Transmission",
        "6G",
        "Data Structures & Algorithms (DSA)",
        "DBMS",
        "Computer Networks",
      ],
    },
  ],
  education: [
    {
      institution: "Indian Institute of Information Technology (IIIT) Dharwad",
      degree: "B.Tech., Computer Science and Engineering",
      period: "2023 – 2027",
      grade: "SGPA (Till 4th sem) : 8.9",
      location: "Dharwad, Karnataka, India",
    },
  ],
  certifications: [
    {
      title: "1st Runner-Up — Agentica 2.0 Hackathon, IIIT Sri City",
      issuer: "IIIT Sri City",
      year: "2026",
      description: "Contributed to CLASSIFYR, an intelligent document classification and validation system.",
    },
    {
      title: "GirlScript Summer of Code 2026 — Contributor/Mentee",
      issuer: "GirlScript Foundation",
      year: "2026",
      description: "Selected to participate in an open-source contribution program in the AI/Agents Track.",
    },
    {
      title: "Postman API Fundamentals Student Expert / API Beginner Learning Path",
      issuer: "Postman",
      year: "2025",
      description: "Completed learning path covering API concepts, GET/POST/PUT/DELETE requests, parameters, and API testing.",
    },
  ],
  seo: {
    title: "Charvi Mantri — Software Engineer & Applied AI/ML Researcher",
    description:
      "Editorial portfolio of Charvi Mantri, Computer Science and Engineering undergraduate at IIIT Dharwad with hands-on experience in document intelligence, financial-news data preparation, and 6G semantic communications.",
    keywords: [
      "Charvi Mantri",
      "Software Engineer",
      "Applied AI",
      "Document Intelligence",
      "CLASSIFYR",
      "IIIT Dharwad",
      "Agentica 2.0",
      "Financial Data Processing",
      "Semantic Communication 6G",
    ],
  },
};
