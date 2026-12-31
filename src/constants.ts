import handicraftImg from './assets/handicraft.webp';
import jamiaConnectImg from './assets/jamia-connect.webp';
import pathpilotImg from './assets/pathpilot.webp';
import documentSummaryImg from './assets/document-summary.webp';
import retailSupportImg from './assets/retail-support.webp';
import urlShortenerImg from './assets/url-shortener.webp';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  summary: string;
  tags: string[];
  image: string;
  github?: string;
  githubBackend?: string;
  imageAlt?: string;
  demo?: string;
  features: string[];
  architecture: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export interface MediaItem {
  title: string;
  link: string;
  type: 'movie' | 'music';
  image?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "document-summary-chat-assistant",
    title: "Document Summary and Chat Assistant",
    description: "AI-powered document summarization and conversational question answering using RAG.",
    longDescription: "A document assistant that accepts PDFs, DOCX files and images, extracts content, generates summaries and allows users to ask questions about uploaded documents.",
    summary: "A Python and FastAPI application combining document processing, summarization and document-grounded conversational retrieval.",
    tags: ["Python", "FastAPI", "LangChain", "FAISS", "SQLite", "Streamlit"],
    image: documentSummaryImg,
    github: "https://github.com/maneeq166/document-summary-chat-assistant",
    imageAlt: "Document architecture: uploads flow through extraction and chunking to summaries and FAISS retrieval; chat uses retrieval and SQLite history.",
    features: [
      "PDF, DOCX and image processing with OCR",
      "Multi-length summaries and key-point extraction",
      "Document-grounded conversational answers",
      "Session-based conversation history"
    ],
    architecture: "FastAPI handles uploads and chat requests, with Streamlit as the frontend. Extracted document text is processed into summaries and chunks, then indexed with FAISS using LangChain. Chat retrieves document-specific context and uses conversation history stored in SQLite."
  },
  {
    id: "retail-support-agent",
    title: "Retail Support Agent",
    description: "A stateful AI agent for retail support, combining knowledge retrieval and operational tools.",
    longDescription: "A technical assessment project exploring how an AI agent can answer retail support questions using product and policy knowledge and operational lookups.",
    summary: "A stateful retail support agent that combines retrieval with MCP tools for grounded support responses.",
    tags: ["Python", "FastAPI", "BM25", "MCP", "RAG", "Vector Search"],
    image: retailSupportImg,
    imageAlt: "High-level retail architecture: user question enters the agent, which uses knowledge retrieval and operational tools to produce a grounded response.",
    features: [
      "Keyword and semantic retrieval",
      "Product and policy-grounded answers",
      "MCP-based order and shipment lookups",
      "Session validation and agent execution tracing"
    ],
    architecture: "A FastAPI interface connects a stateful agent to knowledge retrieval and MCP operational tools. The agent combines retrieved evidence and tool results to answer support questions. Source code remains private."
  },
  {
    id: "jamia-connect",
    title: "JamiaConnect",
    description: "An all-in-one campus community platform for Jamia Millia Islamia students.",
    longDescription: "JamiaConnect is a comprehensive social and informational hub built from scratch to serve the student community at JMI. It integrates communication tools with academic resources.",
    summary: "A full-stack MERN platform for JMI students with real-time chat, blogging, notice board, and academic resource sharing.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Cloudinary", "Socket.io"],
    image: jamiaConnectImg,
    demo: "https://jamia-connect.vercel.app/",
    github: "https://github.com/maneeq166/jamia-connect",
    features: [
      "Private 1-on-1 real-time chat system",
      "Student blogging platform for sharing stories",
      "Global student search functionality",
      "Live JMI notice board integration",
      "Academic library for Previous Year Questions (PYQs)",
      "Secure file upload system using Multer and Cloudinary"
    ],
    architecture: "Built on the MERN stack with a modular architecture. Real-time features are powered by Socket.io, while media assets are managed through Cloudinary. The frontend uses a responsive React design for seamless mobile and desktop access."
  },
  {
    id: "handicraft-ecommerce",
    title: "Handicraft E-commerce",
    description: "A full-stack marketplace for artisanal products.",
    longDescription: "A complete e-commerce solution featuring product management, secure payments, and a refined shopping experience.",
    summary: "A full-stack artisanal marketplace with role-based access, payment gateway integration, and dynamic product filtering built on Next.js.",
    tags: ["Next.js", "Node.js", "Express", "MongoDB", "Razorpay", "Cloudinary", "Swagger", "Vercel", "Render"],
    image: handicraftImg,
    demo: "https://handicreaft-client.vercel.app/",
    github: "https://github.com/maneeq166/handicraft-be",
    features: [
      "Role-based access (User/Admin panels)",
      "Full product CRUD and order management",
      "Integrated payment gateway",
      "Dynamic pagination and advanced filtering",
      "Responsive design"
    ],
    architecture: "Leverages Next.js for a fast, SEO-friendly frontend. The backend is a separate Express server deployed on Render, communicating with a MongoDB Atlas cluster. Authentication is handled via JWT. The backend separates controllers, services and repositories, with Swagger API documentation."
  },
  {
    id: "pathpilot",
    title: "PathPilot",
    description: "An AI-powered career platform offering resume analysis, skill extraction and personalized job recommendations.",
    longDescription: "PathPilot is a full-stack AI-powered career intelligence platform designed to help students and early-career professionals improve their employability. The system analyzes uploaded resumes, extracts skills, education, and experience using resume parsing techniques, and provides personalized career recommendations. It also supports job matching and skill feedback. The platform combines traditional NLP, pattern-based extraction, and AI-powered analysis to deliver actionable career insights. PathPilot aims to bridge the gap between academic learning and industry requirements by helping users identify skill gaps, discover relevant opportunities, and follow structured career roadmaps.",
    summary: "An AI-powered career intelligence platform that parses resumes, extracts skills, and delivers personalized job matching and career advice.",
    tags: ["React.js", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    image: pathpilotImg,
    demo: "https://path-pilot-peach.vercel.app/",
    github: "https://github.com/maneeq166/PathPilot",
    githubBackend: "https://github.com/maneeq166/PathPilot-be",
    features: [
      "Resume Upload & Analysis",
      "Skill Extraction & Classification",
      "Education and Experience Parsing",
      "AI Career Recommendations",
      "Job Matching System",
      "Skill Feedback"
    ],
    architecture: "The system uses a React frontend with Tailwind CSS for the UI. Express APIs handle business logic and MongoDB stores user profiles, resumes, jobs, and analytics. The AI/NLP layer processes resumes using regex-based parsing, NLP libraries (Natural, Compromise), and LLM integration for generating recommendations. JWT-based authentication secures user accounts and data."
  },
  {
    id: "url-shortener",
    title: "URL Shortener",
    description: "A full-stack link management platform with custom short URLs, QR codes and click analytics.",
    longDescription: "A full-stack URL shortening service that provides custom slugs, QR code generation, and detailed click tracking for users.",
    summary: "A professional link management platform with custom slugs, QR codes, and detailed click analytics.",
    tags: ["Node.js", "Express", "MongoDB", "React", "JWT", "Recharts"],
    image: urlShortenerImg,
    demo: "https://url-shortener-aneeq.vercel.app/",
    github: "https://github.com/maneeq166/url-shortener",
    features: [
      "Custom URL slugs and automatic QR code generation",
      "Link expiration and secure access control",
      "Detailed click analytics (device, country, referrer, timestamps)",
      "RESTful API for programmatic link management",
      "JWT-based authentication for user accounts"
    ],
    architecture: "The backend is a Node.js/Express API that handles URL redirection. MongoDB is used for storing link metadata and analytics. The frontend is a modular React application using custom hooks for data fetching and Recharts for visualization."
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Unthinkable Solutions",
    role: "Software Engineering Intern",
    period: "June 2026 – Present",
    description: [
      "Built a RAG-powered document summarization and conversational assistant using Python, FastAPI, LangChain, FAISS and LLM APIs.",
      "Implemented REST APIs and database-driven applications using C#, ASP.NET Core, Entity Framework Core and SQL Server through structured engineering training."
    ]
  },
  {
    company: "Freelance / Independent",
    role: "Freelance Developer",
    period: "2023 - Present",
    description: [
      "Developed and delivered 2+ Node.js bots for prompt-based image generation on Discord and Slack.",
      "Delivered 4+ frontend projects for agency clients using React.",
      "Built MERN-based e-commerce and hospital management applications tailored to client requirements."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    institution: "BITS Pilani",
    degree: "Bachelor of Technology in Computer Science",
    period: "2026 – Present",
    location: "India"
  },
  {
    institution: "Jamia Millia Islamia",
    degree: "Diploma in Computer Engineering",
    period: "2023 - 2026",
    location: "New Delhi, India"
  }
];

export const SKILLS = {
  languages: ["Python", "C#", "JavaScript", "TypeScript", "SQL", "C/C++"],
  frameworks: ["FastAPI", "ASP.NET Core", "Entity Framework Core", "Node.js", "Express", "REST APIs", "React", "Next.js", "Tailwind CSS"],
  tools: ["LangChain", "RAG", "MCP", "LLM APIs", "Embeddings", "BM25", "PostgreSQL", "MongoDB", "SQL Server", "SQLite", "FAISS", "Qdrant", "Git", "Docker", "Linux", "Postman"]
};

export const MEDIA: MediaItem[] = [
  { title: "Inception", link: "https://www.imdb.com/title/tt1375666/", type: "movie" },
  { title: "The Dark Knight", link: "https://www.imdb.com/title/tt0468569/", type: "movie" },
  { title: "Interstellar", link: "https://www.imdb.com/title/tt0816692/", type: "movie" },
  { title: "The Prestige", link: "https://www.imdb.com/title/tt0482571/", type: "movie" },
  { title: "Memento", link: "https://www.imdb.com/title/tt0209144/", type: "movie" },
  { title: "Dunkirk", link: "https://www.imdb.com/title/tt5013056/", type: "movie" },
  { title: "Tenet", link: "https://www.imdb.com/title/tt6723592/", type: "movie" },
  { title: "Oppenheimer", link: "https://www.imdb.com/title/tt15398776/", type: "movie" },
  { title: "The Matrix", link: "https://www.imdb.com/title/tt0133093/", type: "movie" },
  { title: "Fight Club", link: "https://www.imdb.com/title/tt0137523/", type: "movie" },
  { title: "Pulp Fiction", link: "https://www.imdb.com/title/tt0110912/", type: "movie" },
  { title: "The Shawshank Redemption", link: "https://www.imdb.com/title/tt0111161/", type: "movie" },
  { title: "The Godfather", link: "https://www.imdb.com/title/tt0068646/", type: "movie" },
  { title: "Goodfellas", link: "https://www.imdb.com/title/tt0099685/", type: "movie" },
  { title: "The Departed", link: "https://www.imdb.com/title/tt0407887/", type: "movie" },
  { title: "Whiplash", link: "https://www.imdb.com/title/tt3464902/", type: "movie" },
  { title: "Parasite", link: "https://www.imdb.com/title/tt6751668/", type: "movie" },
  { title: "Blade Runner 2049", link: "https://www.imdb.com/title/tt1856101/", type: "movie" },
  { title: "Arrival", link: "https://www.imdb.com/title/tt2543164/", type: "movie" },
  { title: "The Social Network", link: "https://www.imdb.com/title/tt1285016/", type: "movie" },
  { title: "Blinding Lights - The Weeknd", link: "https://www.youtube.com/watch?v=4NRXx6U8ABQ", type: "music" },
  { title: "Bohemian Rhapsody - Queen", link: "https://www.youtube.com/watch?v=fJ9rUzIMcZQ", type: "music" },
  { title: "Starboy - The Weeknd", link: "https://www.youtube.com/watch?v=34Na4j8AVgA", type: "music" },
  { title: "Circles - Post Malone", link: "https://www.youtube.com/watch?v=wXhTHyIgQ_U", type: "music" },
  { title: "Save Your Tears - The Weeknd", link: "https://www.youtube.com/watch?v=XXYlFuWEuKI", type: "music" }
];
