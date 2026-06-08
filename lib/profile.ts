export const profile = {
  name: "Akash Rai",
  role: "Junior Software Engineer",
  headline: "Software Engineer focused on scalable backend systems, real-time products, and full-stack execution.",
  tagline: "I build reliable web systems where fast interfaces meet event-driven backends.",
  location: "Gorakhpur, Uttar Pradesh, India",
  email: "akash.rai@iitg.ac.in",
  altEmail: "raiakshalini1210@gmail.com",
  phone: "+91 6002919671",
  github: "https://github.com/sky9891",
  linkedin: "https://www.linkedin.com/in/akashrai1210/",
  classification: {
    primaryRole: "Software Engineer",
    seniority: "Junior",
    reasoning:
      "The strongest signal is hands-on full-stack and backend engineering: MERN apps, Socket.IO, Kafka, Redis, Go networking, REST APIs, and deployment. The profile is early-career because the experience depth is internship/project-heavy rather than multi-year ownership across production teams.",
    strengths: ["real-time systems", "backend services", "full-stack product delivery", "algorithms", "fast learning from IIT Guwahati background"]
  }
};

export const stats = [
  { label: "Daily events handled", value: "10K+" },
  { label: "Latency improvement", value: "35%" },
  { label: "Coding problems", value: "450+" },
  { label: "GitHub repos", value: "18" }
];

export const projects = [
  {
    title: "Chat Application",
    type: "Real-time MERN platform",
    href: "https://github.com/sky9891/Chat-Application",
    summary:
      "Production-style messaging system with private/group chat, authenticated sessions, presence, typing indicators, and deployable client-server architecture.",
    impact: ["Designed Socket.IO channels for sub-100ms real-time feedback", "Protected APIs with JWT-based authentication", "Structured backend to support 500+ concurrent user sessions in testing"],
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT"]
  },
  {
    title: "HTTP Server in Go",
    type: "Systems engineering case study",
    href: "https://github.com/sky9891/http-server",
    summary:
      "Low-level HTTP server using Go networking primitives, built to understand TCP handling, routing, concurrency, and request lifecycle internals.",
    impact: ["Used goroutines for concurrent client handling", "Implemented modular endpoint routing", "Reached ~3ms average request handling in local benchmarks"],
    stack: ["Go", "TCP", "HTTP", "Goroutines", "Networking"]
  },
  {
    title: "Graph Algorithms Visualizer",
    type: "Algorithm education tool",
    href: "https://github.com/sky9891/GRAPHALGOVISUALIZER",
    summary:
      "Interactive visual playground for shortest-path and traversal algorithms, optimized for clarity, responsiveness, and recruiter-friendly demonstrations.",
    impact: ["Visualized BFS, Dijkstra, and A* execution step-by-step", "Improved pathfinding speed through heuristic-based optimization", "Built responsive UI for desktop and mobile use"],
    stack: ["React", "JavaScript", "SCSS", "Algorithms", "Graph Theory"]
  }
];

export const experience = [
  {
    role: "Software Development Intern",
    company: "DigyAi Technologies (OPC) Pvt. Ltd.",
    period: "Internship",
    bullets: [
      "Built a Kafka-backed notification service in Node.js for order, payment, and inventory event streams.",
      "Added Redis-based dynamic routing to segment recipients and cut notification latency by roughly 35%.",
      "Integrated WebSockets and Firebase Cloud Messaging to support real-time and push delivery across clients."
    ]
  }
];

export const skills = [
  { group: "Languages", items: ["C++", "JavaScript", "Python", "Go"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Socket.IO", "JWT"] },
  { group: "Data & Infra", items: ["MongoDB", "MySQL", "SQL", "Redis", "Kafka"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Render", "Vercel"] }
];

export const achievements = [
  "JEE Advanced category rank 18 nationally.",
  "Dakshana Scholar, selected from the top tier of JNV students for full JEE preparation support.",
  "NTSE Stage 1 qualified.",
  "Solved 450+ algorithmic problems across coding platforms."
];
