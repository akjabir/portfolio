export const data = {
  name: "A.K. Jabir",
  role: "Full stack developer",
  overlap: "Available for US Eastern mornings (my evenings)",
  email: "akjabir2018@gmail.com",
  github: "https://github.com/akjabir",
  linkedin: "https://www.linkedin.com/in/ak-jabir/",
  resume: "https://drive.google.com/uc?export=download&id=1k3jIEPgFb-gP8P57vVbquYHXDMi8T-Gh",
  about: [
    "I build modern, scalable web applications, from React and Next.js interfaces to Node.js, NestJS and Django APIs.",
    "Right now I’m exploring SaaS architecture and AI engineering: RAG, multi-agent systems and tool calling.",
  ],
  skills: {
    Frontend: ["TypeScript", "JavaScript", "React", "Next.js", "Redux"],
    Backend: ["Node.js", "Express", "NestJS", "Django", "REST", "GraphQL"],
    Data: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "Drizzle", "Mongoose"],
    AI: ["LLMs", "RAG", "LangChain", "Multi-agent systems", "Embeddings", "Tool calling"],
    DevOps: ["Docker", "NGINX", "AWS", "GitHub Actions", "VPS"],
  },
  projects: [
    { name: "EventHive API", repo: "eventhive-api", tags: "TypeScript, Express, PostgreSQL",
      text: "Event and ticket booking backend with JWT auth, role-based access, row-level locking and atomic bookings." },
    { name: "Movie Explorer", repo: "movie-explorer", tags: "React, Vite, Tailwind CSS",
      text: "A frontend app for exploring movies." },
    { name: "Ecommerce", repo: "ecoBus", tags: "Django, JWT, SMTP, Celery",
      text: "Web based e-commerce platform with user management and order processing." },
  ],
  process: [
    ["Understand", "Agree on the problem, the users and what done looks like."],
    ["Design", "Model the data, define the API and sketch the screens."],
    ["Build", "Ship in small, typed, reviewable pieces."],
    ["Test", "Check the critical paths, permissions and edge cases."],
    ["Deploy", "Containerise, automate with CI/CD, then monitor and improve."],
  ],
  // Fill these with your own real content. Empty items are hidden on the live site.
  experience: [
    {
      title: "Software Engineer (Project-Based)",
      place: "Pythonbd IT Solution · Agargaon, Dhaka",
      time: "January 2025 – Present",
      text: "Develop and maintain enterprise ERP applications and business management modules. Design and build REST APIs with Django REST Framework, along with database models, backend logic and business workflows. Work with the team on requirements, testing, deployment, code reviews and documentation.",
    },
    {
      title: "Software Engineer",
      place: "Fiatech Limited · Niketon, Gulshan-1, Dhaka",
      time: "December 2023 – December 2024",
      text: "Developed and maintained web applications with Python and Django. Designed, optimised and managed backend databases, built and integrated REST APIs and third-party services, and improved application performance and database efficiency.",
    },
  ],
  video: "", // YouTube embed link, e.g. https://www.youtube.com/embed/VIDEO_ID (60–90 seconds, with captions)
  story: { start: "", turningPoint: "", now: "" }, 
  cases: { // key = repo name
    "eventhive-api": {
      role: "Solo developer. I designed the PostgreSQL schema and built the REST API with TypeScript and Express, including JWT authentication, role and ownership checks, event management, ticket booking and cancellation.",
      error: "When several people book the same event at once, each request can see the same free seats, which risks selling more tickets than the event has.",
      fix: "I run each booking in a database transaction and lock the event row with SELECT ... FOR UPDATE, so competing bookings wait their turn. The seat update also checks that enough seats remain, and any failure rolls everything back.",
      live: "https://b8-a2-ten.vercel.app/",
    },
    "movie-explorer": {
      role: "Solo developer. I built the interface with React and Tailwind CSS, connected it to the TVMaze API, and added live search, a details modal, and loading, error and empty states.",
      error: "Each keystroke sent a new search request, so a slower, older response could overwrite the results for the latest search.",
      fix: "I give every request an ID and only update the screen if the response belongs to the most recent one.",
      live: "https://movie-explorer-ten.vercel.app/",
    },
  "ecoBus": {
      role: "Sole creator of IT Fair BD, a live online store for IT products in Bangladesh. I handled market analysis, product design and development, covering the product catalogue, category and brand browsing, product pages and cart.",
      error: "IT is premium and expensive in Bangladesh, so customers are hesitant to buy online without seeing the product first.",
      fix: "I added a live demo of the product, with a 360° view and zoom, so customers can see it in detail before buying.",
      live: "https://itfairbd.com",
    },
  },
  blog: [ // 400–600 words each, with one clear lesson
    { title: "How I started coding",
      body: `My journey into software engineering began in college. While exploring career options, I became interested in computer networking and, on a friend's suggestion, started learning it. I eventually realised it wasn't the right fit for me.

      So I tried web development, starting with HTML and CSS on W3Schools. The more I practised, the more I enjoyed building websites. Before I had even finished all the lessons, I had created several website templates, and that gave me the confidence to continue.

      At university, studying Computer Science and Engineering, I gradually learned C, Python and JavaScript. With Python and Django, I built my first blog website. Later, I worked on an e-commerce project to gain practical development experience.

      Things became more interesting when I joined a software development group with some senior developers. I started contributing to different projects and learned what real-world development work looks like.

      After university, I interviewed at a software company in Gulshan, Dhaka, and began my professional career as a software developer. I spent about a year there, gaining practical experience and improving my skills.

      Since then, I have been learning React, Next.js and AWS. I have also been working on my spoken English and communication, because technical skills are only part of the job.

      Today, my goal is to become a stronger full-stack engineer and work remotely with international teams. I'm still learning, building projects and improving how I solve problems. This is just the beginning, and there is much more I want to build.`,
      lesson: "You don't have to pick the right path first. Trying one, and admitting it doesn't fit, can lead you to the one that does.",
      image: "" },
  ],
   bugs: [
    {
      title: "My first deployment: a 3-day debugging journey",
      error: "My project worked locally but refused to run properly on the live server.",
      fix: "Over two to three days, I checked the configuration, reviewed the code, investigated the errors and tried different solutions until the project was live. I haven't hit the same issue since.",
    },
  ], 
};

// One colour per layer of the stack
export const layers = { Frontend: "#38bdf8", Backend: "#4ade80", Data: "#fb923c", AI: "#c084fc", DevOps: "#fb7185" };
export const layerOf = tech => {
  const name = tech === "Node.js" ? "Node.js" : tech === "Postgres" ? "PostgreSQL" : tech;
  const hit = Object.entries(data.skills).find(([, list]) => list.includes(name));
  return layers[hit ? hit[0] : "Frontend"];
};
export const projectLayer = { "eventhive-api": "Backend", "movie-explorer": "Frontend", "-task_management_system": "Backend", B8A3: "Data" };

