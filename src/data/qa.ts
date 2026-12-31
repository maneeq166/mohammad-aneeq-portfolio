export const QA_PAIRS = [
  {
    question: "Tell me about yourself.",
    answer: "I'm Mohammad Aneeq, a Software Engineering Intern at Unthinkable Solutions and a BTech Computer Science student at BITS Pilani. My experience spans backend engineering, full-stack development and applied AI, including Python, .NET and JavaScript technologies.",
    featured: true,
  },
  {
    question: "What are you currently working on?",
    answer: "I've been a Software Engineering Intern since June 2026, working across backend engineering, .NET, Python and applied AI while pursuing my BTech in Computer Science at BITS Pilani. My projects include a document summarization and chat assistant and a retail support agent.",
    featured: true,
  },
  {
    question: "Why did you move from MERN toward Python and Backend Engineering?",
    answer: "MERN gave me a solid foundation, but over time I became more interested in backend architecture, databases, APIs, and system design. Python also opens the door to AI engineering, which is an area I want to specialize in. Instead of being only a full-stack developer, I want deeper backend expertise."
  },
  {
    question: "Which project are you most proud of?",
    answer: "Jamia Connect is probably the project I'm most proud of. It combines authentication, real-time communication, file uploads, and user interactions into one platform. It challenged me to think beyond CRUD applications and helped me understand how users interact with a system in real time.",
    featured: true,
  },
  {
    question: "What problem does Jamia Connect solve?",
    answer: "Jamia Connect was built as a campus platform where students can communicate, share resources, and interact more efficiently. The idea was to create a central place for collaboration rather than relying on scattered communication channels."
  },
  {
    question: "How did you build the real-time chat system in Jamia Connect?",
    answer: "I used Socket.IO to establish real-time communication between users. Messages are emitted through socket events and delivered instantly without page refreshes. Building it taught me a lot about event-driven programming, connection management, and handling live user interactions."
  },
  {
    question: "What did you learn from building the URL Shortener?",
    answer: "The URL Shortener taught me a lot about backend design. Besides shortening URLs, I added analytics, expiration logic, and QR code generation. It helped me understand API design, tracking user actions, and structuring backend services around a specific business requirement."
  },
  {
    question: "Tell me about your E-commerce project.",
    answer: "The project is a full-stack e-commerce platform built with Next.js, Node.js, MongoDB, and Razorpay. It includes authentication, product management, shopping cart functionality, and payment integration. It was a good introduction to building larger applications with multiple moving parts."
  },
  {
    question: "What is your Hospital Management System project?",
    answer: "I developed a MERN-based hospital management application as part of my freelance work. I don't publicly share client-specific details."
  },
  {
    question: "How do you usually design a backend system?",
    answer: "I start by understanding the business workflow first. Then I identify the core entities, design the database schema, define APIs, and think about authentication and permissions. I prefer starting simple and adding complexity only when necessary."
  },
  {
    question: "How do you handle authentication and authorization?",
    answer: "I've used JWT-based authentication, protected routes, role-based access and Google OAuth in my projects."
  },
  {
    question: "How do you design databases for your projects?",
    answer: "I start by identifying the entities and relationships. After that I think about the queries the application will need most often. The goal is to create a schema that is simple, maintainable, and capable of supporting future features."
  },
  {
    question: "Why are you interested in AI Engineering?",
    answer: "I'm interested in the engineering side of AI rather than the research side. What excites me is building useful applications that combine traditional backend systems with AI capabilities such as retrieval, search, automation, and intelligent workflows.",
    featured: true,
  },
  {
    question: "What AI projects have you built?",
    answer: "I've developed a document summarization and chat assistant using RAG, along with a retail support agent that combines knowledge retrieval and MCP tools for operational queries. The retail project is a technical assessment and its source code is private.",
    featured: true,
  },
  {
    question: "What is RAG and why are you learning it?",
    answer: "RAG stands for Retrieval-Augmented Generation. Instead of relying only on an LLM's training data, the system retrieves relevant information before generating a response. It's one of the most practical ways to build AI systems that work with company documents and knowledge bases."
  },
  {
    question: "Are you available for freelance or contract work?",
    answer: "Yes. I'm open to freelance and contract opportunities, especially projects involving backend development, APIs, automation systems, dashboards, internal tools, or full-stack web applications. I prefer projects where I can solve real business problems rather than only build landing pages.",
    featured: true,
  },
  {
    question: "What freelance experience do you have?",
    answer: "Since 2023, I've delivered 2+ Node.js image-generation bots for Discord and Slack, 4+ React frontend projects for agencies, and MERN-based e-commerce and hospital management applications.",
    featured: true,
  },
  {
    question: "What services can you currently provide to clients?",
    answer: "I develop backend APIs, full-stack applications, AI integrations, automation systems and custom business software using Python, .NET and JavaScript technologies.",
    featured: true,
  },
  {
    question: "What type of projects are you looking for?",
    answer: "I'm most interested in backend-heavy applications, SaaS products, automation systems, internal tools, and platforms that involve meaningful engineering challenges. I enjoy projects where architecture and problem-solving matter."
  },
  {
    question: "Can you build a complete web application from idea to deployment?",
    answer: "Yes. My previous projects involved frontend development, backend APIs, authentication, databases, deployment, and integrations. While I continue improving my backend skills, I'm comfortable handling the entire development process for many web applications."
  },
  {
    question: "Why should someone hire you?",
    answer: "I focus on understanding the problem before writing code. I enjoy building systems that are maintainable and practical rather than rushing to ship features. I'm also continuously learning, which helps me adapt quickly when a project requires technologies I'm not yet familiar with.",
    featured: true,
  },
  {
    question: "What kind of opportunities are you looking for?",
    answer: "I'm open to freelance and contract work, collaborations and relevant software engineering opportunities across backend, full-stack and applied AI."
  },
  {
    question: "What's your tech stack?",
    answer: "My experience spans Python, FastAPI, C#, ASP.NET Core, Entity Framework Core, LangChain, React, Next.js, Node.js, Express, SQL and MongoDB, alongside RAG, MCP and vector retrieval systems.",
    featured: true,
  },
  {
    question: "What are your career goals?",
    answer: "I'm developing as a software engineering generalist with interests in backend systems, applied AI and product development. I'm open to freelance work, contract opportunities and relevant software engineering roles.",
    featured: true,
  },
  {
    question: "How can I contact you?",
    answer: "The best way to reach me is by [Email](mailto:aneeqmohd1233@gmail.com). You can also connect on [LinkedIn](https://linkedin.com/in/mohammad-aneeq) or [GitHub](https://github.com/maneeq166). Visit the [Contact page](/contact) for enquiries.",
    featured: true,
  }
];

export const FEATURED_QA_PAIRS = QA_PAIRS.filter((qa) => qa.featured);
