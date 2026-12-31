import { Binary, Braces, ChartLine, Database, Layers, Network, Search, Server, Table, Workflow } from 'lucide-react';

// Columns in the 48px sprite. See public/marks.txt for sources.
const marks = [
  'Cloudinary','C/C++','C#','Docker','.NET','Express','FastAPI','Git','JavaScript',
  'JWT','LangChain','Linux','SQL Server','MCP','MongoDB','Next.js','Node.js',
  'PostgreSQL','Postman','Python','Qdrant','Razorpay','React','Render','Socket.io',
  'SQLite','Streamlit','Swagger','Tailwind CSS','TypeScript','Vercel'
];
const symbols: Record<string, typeof Database> = {
  SQL: Database, 'Entity Framework Core': Table, 'REST APIs': Server, RAG: Workflow,
  'LLM APIs': Network, Embeddings: Binary, BM25: Search, FAISS: Layers,
  'Vector Search': Search, Recharts: ChartLine
};

export function TechMark({ name }: {name: string}) {
  const brand = name === 'React.js' ? 'React' : name === 'ASP.NET Core' ? '.NET' : name;
  const index = marks.indexOf(brand);
  if (index < 0) {
    const Icon = symbols[name] ?? Braces;
    return <Icon className="skill-symbol" size={16} aria-hidden="true" />;
  }
  return <span aria-hidden="true" className="tech-mark" data-brand={brand}
    style={{backgroundSize: marks.length * 100 + '% 100%', backgroundPosition: index / (marks.length - 1) * 100 + '% 50%'}} />;
}
