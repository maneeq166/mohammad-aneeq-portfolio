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
    description: "Summarises documents and answers questions about their contents.",
    longDescription: "Users can upload a PDF, Word document or image, review a summary and ask follow-up questions about the text.",
    summary: "The assistant retrieves relevant passages from the uploaded document before generating each answer.",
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
    description: "Looks up orders, shipments and policies to answer customer questions.",
    longDescription: "I built this retail support agent as a technical assessment. It answers questions about products and store policies and can check orders and shipments.",
    summary: "The agent combines document search with MCP tools for order and shipment lookups.",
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
    description: "Campus messaging, notices and academic resources for JMI students.",
    longDescription: "JamiaConnect gives students at Jamia Millia Islamia a single place to exchange messages, publish posts and share study materials.",
    summary: "Students can browse notices and past examination papers alongside private conversations.",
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
    description: "An online marketplace for handcrafted products.",
    longDescription: "Customers can filter handcrafted products and pay through Razorpay. Administrators manage the product catalogue.",
    summary: "Role-based access separates customer purchases from catalogue management.",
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
    architecture: "The frontend uses Next.js. The backend is a separate Express server deployed on Render, communicating with a MongoDB Atlas cluster. Authentication is handled via JWT. The backend separates controllers, services and repositories, with Swagger API documentation."
  },
  {
    id: "pathpilot",
    title: "PathPilot",
    description: "Analyses resumes and recommends roles based on skills and experience.",
    longDescription: "PathPilot helps students and early-career professionals compare their experience with job requirements. It extracts skills, education and work history from uploaded resumes.",
    summary: "The platform uses the extracted information to recommend roles and identify skills to develop.",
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
    description: "Creates short links and QR codes and tracks clicks.",
    longDescription: "Users can choose a custom short URL, generate a QR code and review click activity for each link.",
    summary: "The dashboard displays click data recorded when visitors follow a short link.",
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
      "Built a document assistant using Python, FastAPI, LangChain and FAISS to summarise uploaded files and answer questions about their contents.",
      "Developed REST APIs and database applications with C#, ASP.NET Core, Entity Framework Core and SQL Server during engineering training."
    ]
  },
  {
    company: "Independent",
    role: "Freelance Developer",
    period: "2023 – Present",
    description: [
      "Delivered 2+ Node.js bots that generate images from text prompts on Discord and Slack.",
      "Delivered 4+ React frontends for agency clients.",
      "Built e-commerce and hospital management applications for clients using the MERN stack."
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
    period: "2023 – 2026",
    location: "New Delhi, India"
  }
];

export const SKILLS = {
  'Languages': ['Python', 'C#', 'JavaScript', 'TypeScript', 'SQL', 'C/C++'],
  'Web Development': ['FastAPI', 'ASP.NET Core', 'Entity Framework Core', 'Node.js', 'Express', 'REST APIs', 'React', 'Next.js', 'Tailwind CSS'],
  'AI & Retrieval': ['LangChain', 'RAG', 'MCP', 'LLM APIs', 'Embeddings', 'BM25', 'FAISS', 'Qdrant'],
  'Databases': ['PostgreSQL', 'MongoDB', 'SQL Server', 'SQLite'],
  'Development Tools': ['Git', 'Docker', 'Linux', 'Postman'],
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
