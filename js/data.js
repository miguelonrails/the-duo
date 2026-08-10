export const initialData = {
  users: {
    miguel: {
      id: "miguel",
      name: "MIGUEL ADRIEL",
      titleName: "MIGUEL",
      lastName: "ADRIEL",
      age: 17,
      role: "System Architect & AI Engineer",
      avatar: "./assets/miguel.jpg",
      status: "ONLINE",
      focus: "Building AI Micro-SaaS & Cloud Systems",
      motto: "Code without boundaries.",
      finances: {
        balance: 14250.00,
        income: 3800.00,
        expenses: 1250.00,
        netWorth: 18900.00,
        goal: 100000.00,
        roadProgress: 18.9,
        investments: [
          { name: "Global Tech ETFs", amount: 8400, percent: 44, icon: "TrendingUp" },
          { name: "High-Yield Reserve", amount: 6500, percent: 34, icon: "ShieldCheck" },
          { name: "SaaS Dev Assets", amount: 4000, percent: 22, icon: "Cpu" }
        ],
        history: [
          { month: "Jan", balance: 8500 },
          { month: "Feb", balance: 10200 },
          { month: "Mar", balance: 12100 },
          { month: "Apr", balance: 14250 },
          { month: "May (Est)", balance: 17500 },
          { month: "Jun (Est)", balance: 21000 }
        ]
      },
      projects: [
        {
          id: "p1",
          name: "NeuroPulse AI",
          desc: "Automated AI content workflow engine for remote creators.",
          problem: "Creators spend 15+ hours manually formatting and scheduling content across platforms.",
          solution: "Autonomous multi-agent pipeline generating native platform formats automatically.",
          market: "Global Creator Economy ($250B+)",
          potential: "R$ 15k/mo ARR target",
          status: "BUILDING",
          owner: "Miguel",
          nextStep: "Implement Stripe webhooks & deploy beta MVP."
        },
        {
          id: "p2",
          name: "CloudHQ CLI",
          desc: "Developer terminal tool for managing multi-cloud serverless deployments.",
          problem: "Cloud configuration is overly verbose for solo indie hackers.",
          solution: "One-command deployment wrapper targeting AWS Lambda & Cloudflare Workers.",
          market: "Indie Developers & Solopreneurs",
          potential: "Open-source + Paid Enterprise Cloud Sync",
          status: "TESTING",
          owner: "Miguel",
          nextStep: "Gather early feedback from 20 GitHub alpha testers."
        },
        {
          id: "p3",
          name: "FlowNotes DB",
          desc: "Local-first markdown knowledge graph for high-velocity students.",
          problem: "Traditional note apps lack fast bi-directional linking and offline privacy.",
          solution: "Rust-powered local graph storage engine.",
          market: "Students & Knowledge Workers",
          potential: "R$ 49/mo Pro License",
          status: "RESEARCH",
          owner: "Miguel",
          nextStep: "Benchmark Rust WASM search query latency."
        }
      ],
      missions: [
        { id: "m1", title: "Complete Rust Systems Programming Book", category: "THIS MONTH", priority: "HIGH", progress: 85, assignee: "Miguel" },
        { id: "m2", title: "Reach Fluent C1 English Certification", category: "THIS YEAR", priority: "HIGH", progress: 78, assignee: "Miguel" },
        { id: "m3", title: "Deploy NeuroPulse AI Public Beta", category: "TODAY", priority: "URGENT", progress: 90, assignee: "Miguel" },
        { id: "m4", title: "Earn First $1,000 USD from Remote Software Work", category: "THIS YEAR", priority: "HIGH", progress: 45, assignee: "Miguel" },
        { id: "m5", title: "Save R$ 25,000 Emergency & Freedom Fund", category: "THIS YEAR", priority: "MEDIUM", progress: 60, assignee: "Miguel" }
      ],
      skills: [
        { category: "Core Tech", items: [{ name: "TypeScript & React", level: 92 }, { name: "Node.js & Python", level: 88 }, { name: "Docker & AWS", level: 75 }, { name: "Rust", level: 60 }] },
        { category: "Languages", items: [{ name: "Portuguese (Native)", level: 100 }, { name: "English (Advanced C1)", level: 85 }, { name: "Japanese (Basic N5)", level: 35 }] },
        { category: "Business & Growth", items: [{ name: "SaaS Architecture", level: 84 }, { name: "Financial Planning", level: 78 }, { name: "SEO & Copywriting", level: 70 }] }
      ],
      books: [
        { id: "b1", title: "The Pragmatic Programmer", author: "Andrew Hunt & David Thomas", status: "CURRENTLY READING", rating: 5, coverColor: "from-blue-600 to-indigo-900" },
        { id: "b2", title: "Zero to One", author: "Peter Thiel", status: "COMPLETED", rating: 5, coverColor: "from-cyan-600 to-blue-900" },
        { id: "b3", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", status: "CURRENTLY READING", rating: 5, coverColor: "from-purple-700 to-slate-900" },
        { id: "b4", title: "The Embedded Entrepreneur", author: "Arvid Kahl", status: "COMPLETED", rating: 4.8, coverColor: "from-emerald-600 to-teal-900" }
      ],
      destinations: [
        { id: "d1", country: "Japan", city: "Tokyo & Kyoto", purpose: "EXCHANGE & TECH EXPLORATION", cost: "R$ 22,000", priority: "MAXIMUM", status: "PLANNING", notes: "Experience Akihabara tech culture, modern AI labs, and traditional gardens." },
        { id: "d2", country: "USA", city: "San Francisco", purpose: "WORK & NETWORKING", cost: "R$ 18,000", priority: "HIGH", status: "TARGET", notes: "Visit Silicon Valley, attend developer summits, connect with founders." },
        { id: "d3", country: "Switzerland", city: "Zurich", purpose: "LIVING & TRAVEL", cost: "R$ 30,000", priority: "MEDIUM", status: "DREAM", notes: "High living standards, tech hubs, alpine scenery." }
      ],
      timeline: [
        { year: "2024", title: "First Lines of Code & Systems Study", desc: "Dedicated 1,000+ hours to web architecture, Python, and algorithm design." },
        { year: "2025", title: "First Paid Remote Projects & Dual HQ Creation", desc: "Started building production tools with Gabriel and formed the HQ vision." },
        { year: "2026", title: "Launch of JARVIS HQ System & SaaS MVPs", desc: "System officially online. Launching NeuroPulse AI and building cash flow." }
      ]
    },

    gabriel: {
      id: "gabriel",
      name: "GABRIEL RIBEIRO",
      titleName: "GABRIEL",
      lastName: "RIBEIRO",
      age: 16,
      role: "UI/UX Product Designer & Fullstack Hacker",
      avatar: "./assets/gabriel.jpg",
      status: "ONLINE",
      focus: "Crafting High-Conversion Products & Motion UI",
      motto: "Design the future before it happens.",
      finances: {
        balance: 11800.00,
        income: 3200.00,
        expenses: 980.00,
        netWorth: 15400.00,
        goal: 100000.00,
        roadProgress: 15.4,
        investments: [
          { name: "Design & Software Assets", amount: 5500, percent: 36, icon: "Layout" },
          { name: "Index Equity Reserve", amount: 6400, percent: 41, icon: "TrendingUp" },
          { name: "Growth Crypto/Tech", amount: 3500, percent: 23, icon: "Zap" }
        ],
        history: [
          { month: "Jan", balance: 6200 },
          { month: "Feb", balance: 8100 },
          { month: "Mar", balance: 9900 },
          { month: "Apr", balance: 11800 },
          { month: "May (Est)", balance: 14500 },
          { month: "Jun (Est)", balance: 18000 }
        ]
      },
      projects: [
        {
          id: "gp1",
          name: "Vortex Motion UI Kit",
          desc: "A futuristic component & micro-animation library for modern web applications.",
          problem: "Standard UI libraries look generic and corporate.",
          solution: "Curated design system with glassmorphism, HUD elements, and fluid motion primitives.",
          market: "Web Designers & SaaS Founders",
          potential: "R$ 12k/mo Digital Product Sales",
          status: "LAUNCHED",
          owner: "Gabriel",
          nextStep: "Market on Twitter/X, Dribbble, and ProductHunt."
        },
        {
          id: "gp2",
          name: "OmniFocus Planner",
          desc: "Minimalist habit & goal execution app built for ambitious teens.",
          problem: "Productivity apps are filled with bloated corporate enterprise features.",
          solution: "Gamified streak tracker with dark aesthetic and instant sound feedback.",
          market: "Young Founders & Students",
          potential: "R$ 29/mo Subscription",
          status: "BUILDING",
          owner: "Gabriel",
          nextStep: "Complete interactive prototype and onboard 50 beta users."
        }
      ],
      missions: [
        { id: "gm1", title: "Master ThreeJS & WebGL Shader Design", category: "THIS MONTH", priority: "HIGH", progress: 80, assignee: "Gabriel" },
        { id: "gm2", title: "Hit B2 English Conversation Fluency", category: "THIS YEAR", priority: "HIGH", progress: 75, assignee: "Gabriel" },
        { id: "gm3", title: "Design & Publish 10 Premium Product UI Concepts", category: "THIS MONTH", priority: "MEDIUM", progress: 65, assignee: "Gabriel" },
        { id: "gm4", title: "Cross R$ 20,000 Total Saved Portfolio", category: "THIS YEAR", priority: "HIGH", progress: 77, assignee: "Gabriel" }
      ],
      skills: [
        { category: "Design & Motion", items: [{ name: "Figma & UI Systems", level: 95 }, { name: "Framer & CSS Motion", level: 90 }, { name: "3D Spline & Blender", level: 70 }] },
        { category: "Engineering", items: [{ name: "HTML, CSS & Tailwind", level: 94 }, { name: "JavaScript & React", level: 82 }, { name: "Next.js", level: 78 }] },
        { category: "Growth & Product", items: [{ name: "Product Strategy", level: 85 }, { name: "UX Copywriting", level: 80 }, { name: "Branding", level: 92 }] }
      ],
      books: [
        { id: "gb1", title: "Refactoring UI", author: "Adam Wathan & Steve Schoger", status: "COMPLETED", rating: 5, coverColor: "from-blue-700 to-cyan-900" },
        { id: "gb2", title: "Don't Make Me Think", author: "Steve Krug", status: "COMPLETED", rating: 5, coverColor: "from-purple-800 to-indigo-950" },
        { id: "gb3", title: "Steal Like an Artist", author: "Austin Kleon", status: "COMPLETED", rating: 4.9, coverColor: "from-amber-600 to-orange-900" }
      ],
      destinations: [
        { id: "gd1", country: "Germany", city: "Berlin", purpose: "TECH & DESIGN CULTURE", cost: "R$ 20,000", priority: "MAXIMUM", status: "PLANNING", notes: "Vibrant startup community, world-class design studios, central European hub." },
        { id: "gd2", country: "South Korea", city: "Seoul", purpose: "TRAVEL & TECH INSPIRATION", cost: "R$ 24,000", priority: "HIGH", status: "TARGET", notes: "Futuristic architecture, digital lifestyle, high speed connectivity." },
        { id: "gd3", country: "Canada", city: "Vancouver", purpose: "STUDY & OUTDOORS", cost: "R$ 28,000", priority: "MEDIUM", status: "DREAM", notes: "Mountain views, tech ecosystem, high quality of life." }
      ],
      timeline: [
        { year: "2024", title: "Discovered Product Design & Web Hackathons", desc: "Fell in love with visual aesthetics, component design, and responsive interfaces." },
        { year: "2025", title: "First Commercial UI Freelance Contracts", desc: "Designed interfaces for early stage startups and saved first capital." },
        { year: "2026", title: "Vortex UI Launch & JARVIS System Co-founding", desc: "Joined forces with Miguel to build shared automated SaaS ventures." }
      ]
    }
  },

  shared: {
    duoName: "MIGUEL & GABRIEL",
    synergyScore: 98,
    combinedNetWorth: 34300.00,
    sharedProjects: [
      {
        id: "sp1",
        name: "DUO HQ System OS",
        desc: "Private command center for tracking growth, wealth, SaaS experiments, and global travel.",
        problem: "Need a unified hub to manage joint vision, finances, and execution without corporate bloat.",
        solution: "High-tech futuristic dashboard with JARVIS core, multi-profile state, and interactive metrics.",
        market: "Internal Private Infrastructure",
        potential: "Freedom Engine",
        status: "LAUNCHED",
        owner: "Shared",
        nextStep: "Daily execution, goal logging, and continuous feature expansion."
      },
      {
        id: "sp2",
        name: "HyperScale Remote Studio",
        desc: "Joint digital agency / SaaS foundry targeting international clients in North America & Europe.",
        problem: "Local market budget limits.",
        solution: "High-end product design & engineering studio billing in USD & EUR.",
        market: "US & European Tech Founders",
        potential: "$5,000 USD / mo combined",
        status: "BUILDING",
        owner: "Shared",
        nextStep: "Publish studio portfolio site and target 3 anchor clients."
      }
    ],
    sharedMissions: [
      { id: "sm1", title: "Reach R$ 100,000 Combined Freedom Portfolio", deadline: "Dec 2026", progress: 34, priority: "URGENT" },
      { id: "sm2", title: "Take First International Work-Retreat Abroad", deadline: "Mid 2027", progress: 25, priority: "HIGH" },
      { id: "sm3", title: "Build & Scale Joint SaaS to $2,000 USD MRR", deadline: "Late 2027", progress: 40, priority: "HIGH" },
      { id: "sm4", title: "Master English to Native-Level Remote Fluency", deadline: "Ongoing", progress: 82, priority: "MEDIUM" }
    ],
    sharedDreams: [
      {
        id: "sd1",
        title: "WORK FROM ANYWHERE",
        category: "FREEDOM",
        image: "./assets/remote_work.jpg",
        quote: "No offices, no ceilings. Just code, design, high-speed Wi-Fi, and the ocean view."
      },
      {
        id: "sd2",
        title: "TRAVEL THE WORLD TOGETHER",
        category: "EXPLORATION",
        image: "./assets/tokyo.jpg",
        quote: "From Tokyo's night skyline to Switzerland's mountain peaks. Exploring the planet as brothers."
      },
      {
        id: "sd3",
        title: "BUILD VENTURES THAT MATTER",
        category: "ENTREPRENEURSHIP",
        image: "./assets/hq_workspace.jpg",
        quote: "Creating software that people love, generating financial independence on our own terms."
      }
    ]
  }
};
