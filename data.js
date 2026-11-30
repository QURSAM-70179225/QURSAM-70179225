/* =========================================================
   PORTFOLIO CONTENT — edit this file to update your site.
   Everything below (projects, experience, awards, certs)
   is rendered automatically by script.js. No HTML editing needed.
   ========================================================= */

const PORTFOLIO = {

  name: "Qursam Bibi",
  title: "AI Developer & Full-Stack Engineer",
  cgpa: "3.89",
  location: "Lahore, Pakistan",
  github: "https://github.com/QURSAM-70179225",
  linkedin: "https://www.linkedin.com/in/qursam-bibi/",

  // Every hackathon you've taken part in (used for the hackathon count)
  hackathons: [
    { name: "Alibaba Cloud AI Hackathon", org: "Alibaba Cloud × Alkhidmat Foundation", project: "SafePath AI" },
    { name: "Hacktoberfest Hack Day", org: "The University of Lahore", project: "Study Buddy" },
    { name: "Women Tech Quest", org: "10Pearls Lahore", project: "Smart Bill Analytics" },
    { name: "COLABS Hackathon", org: "COLABS" },
    { name: "NASTP × MLH Hackathon", org: "NASTP · Major League Hacking" },
    { name: "Computing Cup AI Hackathon", org: "Riphah International University", project: "Brief-to-Tickets" }
  ],

  // Scrolling highlights strip under the hero
  ticker: [
    "🥈 2nd Place · RC3 Riphah Championship",
    "🥉 3rd Place · The Infinity Hack '26",
    "🛡️ Red-teamed an LLM against prompt injection",
    "💧 Co-Founder · PaaniPulse",
    "🚀 NASA Space Apps Challenge",
    "💸 PayPal AI Hackathon",
    "🎓 3.89 CGPA",
    "🏅 Honhaar Merit Scholar",
    "☁️ Alibaba Cloud × Alkhidmat AI Hackathon",
    "🤝 COLABS Hackathon",
    "🚀 NASTP × MLH Hackathon",
    "🥈 2nd of 40+ teams · Riphah Computing Cup AI Hackathon",
    "🎃 Hacktoberfest Hack Day · UOL",
    "👩‍💻 Women Tech Quest 2026",
    "🤖 Skkillo AI Challenge",
    "🌍 Aspire Leaders Scholar",
    "💚 Alkhidmat Fellow",
    "🎤 TEDx UOL Operations",
    "🥇 1st Place · Omecta Quiz",
    "🚀 DreamVerse AI is live",
    "✦ Open to work"
  ],

  // Tech that orbits your photo in the hero
  orbit: ["Python", "React", "FastAPI", "Flutter", "Gemini", "OpenAI", "Ollama", "Node.js", "TypeScript", "Tailwind"],

  // Rotating titles in the hero typing animation
  roles: [
    "AI Developer",
    "LLM Safety & Red-Teaming",
    "Full-Stack Engineer",
    "LLM Integration Builder",
    "Hackathon Builder"
  ],

  // Path to your resume (put the PDF in the repo root with this name)
  resume: "resume.pdf",

  // Formspree form ID — create a free form at https://formspree.io,
  // then paste the ID (the part after /f/). Leave as-is to fall back to email.
  formspreeId: "YOUR_FORM_ID",
  email: "qursam21@gmail.com",

  // Stats on the About section are counted automatically from the lists below.
  // Add an extra fixed stat here if you like, e.g. { num: "500+", label: "TEDx attendees managed" }
  extraStats: [
    { num: "3.89", label: "CGPA" }
  ],

  // What you offer freelance clients
  services: [
    { icon: "fa-robot", title: "AI & LLM Integration", text: "Chatbots, RAG, summarizers and content tools powered by Gemini, OpenAI or open-weight models." },
    { icon: "fa-layer-group", title: "Full-Stack Web Apps", text: "React frontends with FastAPI or Node backends, real-time features and clean REST APIs." },
    { icon: "fa-mobile-alt", title: "Cross-Platform Mobile", text: "Flutter apps for Android and iOS from a single codebase, with AI features built in." },
    { icon: "fa-file-invoice", title: "Data & Automation", text: "OCR pipelines, Python automation and Streamlit dashboards that turn messy data into answers." }
  ],

  // category: any of "hack", "ai", "web", "uol"   |   status: "Shipped", "Live", "In Progress", "Hackathon", "Open Source"
  // featured: true puts a project in the big Featured Work grid (art = emoji, tagline = one punchy line)
  projects: [
    {
      id: "brieftotickets",
      title: "Brief-to-Tickets",
      category: ["hack", "ai"],
      event: "Riphah Computing Cup AI Hackathon · Nov 2026 · 2nd of 40+ teams",
      status: "Hackathon",
      featured: true,
      art: "🛡️",
      tagline: "An LLM pipeline where Python, not the model, decides what is true — then red-teamed against prompt injection.",
      summary: "LLM pipeline that turns a client brief into Jira-style tickets and client questions, and never guesses what the brief does not say.",
      role: "Team Lead & Developer",
      problem: "Client briefs are vague, and AI tools that turn them into tickets tend to invent requirements nobody asked for.",
      solution: "A five-stage pipeline where every extracted fact must carry a word-for-word quote from the brief, a Python step verifies each quote, and anything the brief does not state becomes a question for the client.",
      highlights: [
        "Every ticket points back to the exact sentence it came from",
        "Python verification step checks each quote against the brief",
        "Red-teamed against prompt injection: across three runs no ticket was wrongly marked ready and nothing leaked; the Python checks flagged most injected lines, and the client questions dipped only slightly (16 to about 15)",
        "Streamlit web app with JSON, CSV and Markdown export"
      ],
      stack: ["Python", "Streamlit", "Groq", "LLM Validation"],
      links: { github: "https://github.com/QURSAM-70179225/jira-ticket-generating" }
    },
    {
      id: "devtooling",
      title: "AI Developer Tooling",
      category: ["hack", "ai"],
      event: "Riphah Computing Cup AI Hackathon · Nov 2026 · 2nd of 40+ teams",
      status: "Hackathon",
      summary: "Two Python developer tools: a GitHub repository analyser and an LLM pull request reviewer.",
      role: "Team Lead & Developer",
      problem: "Understanding an unfamiliar repository and checking pull requests against their tickets both take developers a lot of time.",
      solution: "An analyse command that reports on any public GitHub repository, and a pull request reviewer that checks each pull request against its Jira ticket's acceptance criteria.",
      highlights: [
        "Repository report covers tech stack, structure, complexity score, dependency health and commit activity",
        "Pull request reviewer checks changes against the ticket's acceptance criteria using an LLM",
        "Never merges when anything is uncertain"
      ],
      stack: ["Python", "LLM APIs", "CLI", "GitHub"],
      links: { github: "https://github.com/QURSAM-70179225/ai-developer-tooling" }
    },
    {
      id: "associationrules",
      title: "Association Rule Mining at Scale",
      category: ["hack"],
      event: "Riphah Computing Cup AI Hackathon · Nov 2026 · 2nd of 40+ teams",
      status: "Hackathon",
      summary: "Finds which products are bought together across 500,000 shopping baskets.",
      role: "Team Lead",
      problem: "With 2,000 products, the number of possible combinations is far too large to check one by one.",
      solution: "The Eclat method with bitsets: only groups that are already frequent are grown, and each count is a fast comparison of two rows of on/off switches.",
      highlights: [
        "500,000 baskets and 2,000 products",
        "Frequent itemsets at 0.3% support and rules at 60% confidence",
        "Built with a teammate in Google Colab"
      ],
      stack: ["Python", "Eclat", "Bitsets", "Google Colab"],
      links: { github: "https://github.com/QURSAM-70179225/association-rule-mining" }
    },
    {
      id: "nearduplicate",
      title: "Near-Duplicate Document Detection",
      category: ["hack"],
      event: "Riphah Computing Cup AI Hackathon · Nov 2026 · 2nd of 40+ teams",
      status: "Hackathon",
      summary: "Finds every pair of near-identical articles among 112,571 documents in under 15 minutes.",
      role: "Team Lead",
      problem: "Comparing every document with every other one means about 6.3 billion comparisons, which would take more than a day.",
      solution: "MinHash fingerprints and locality-sensitive hashing cut the work to about 100,000 candidate pairs, and each candidate is then checked exactly.",
      highlights: [
        "112,571 documents processed within a 15-minute limit",
        "About 6.3 billion comparisons reduced to about 100,000",
        "Exact Jaccard check on every candidate, so the output has no false pairs",
        "Built with a teammate in Google Colab"
      ],
      stack: ["Python", "MinHash", "LSH", "Google Colab"],
      links: { github: "https://github.com/QURSAM-70179225/Similar_File_Detection" }
    },
    {
      id: "paanipulse",
      title: "PaaniPulse",
      category: ["ai"],
      event: "Co-Founder · CleanTech Hackathon 2026 (LUMS × OGDCL)",
      status: "In Progress",
      featured: true,
      art: "💧",
      tagline: "Voice-first smart irrigation that tells solar-pump farmers, each morning, whether to run the pump.",
      summary: "A co-founded startup that advises solar-pump farmers by voice (Urdu, Punjabi, English) whether to irrigate today, with safe remote pump control.",
      role: "Co-Founder",
      problem: "Once solar panels are paid for, pumping is free and unmetered, so farmers over-irrigate — wasting water and lowering the water table.",
      solution: "A daily voice advisory plus a GSM-SIM soil probe and pump box, with remote start/stop guarded by a safety check and an automatic stop when time is up or the soil is already wet.",
      highlights: [
        "Shaped through mentoring at the LUMS CleanTech Hackathon (LCE × OGDCL)",
        "Safety check before any remote pump start; auto-stop when soil is wet",
        "Voice-first, picture-based design for farmers who cannot read",
        "Preparing a field pilot and first installer partners"
      ],
      stack: ["Python", "LLMs", "Voice", "GSM/IoT"],
      links: {}
    },
    {
      id: "novaworks",
      title: "NovaWorks CRM",
      category: ["ai", "hack", "web"],
      event: "The Infinity Hack '26 · 3rd Place (team of 4)",
      status: "Hackathon",
      featured: true,
      art: "🗂️",
      tagline: "Paste a meeting transcript; get validated projects and tasks with owners, deadlines and estimates.",
      summary: "An AI project manager that turns a planning-meeting transcript into validated projects and tasks, built in 3 hours and placed 3rd.",
      role: "Team Lead",
      problem: "Decisions made in planning meetings are lost or turned into tasks by hand.",
      solution: "The AI reads the transcript, keeps only the final decisions, and builds projects and tasks with owners, deadlines and estimated hours — validating every result before an all-or-nothing save.",
      highlights: [
        "Led a 4-person team to 3rd place at The Infinity Hack '26",
        "Server-enforced role-based access and workload warnings",
        "Owned integration, testing, deployment and the live demo",
        "Installable as a PWA"
      ],
      stack: ["React", "Node.js", "LLMs", "PWA"],
      links: { github: "https://github.com/QURSAM-70179225/Infinity-Hackathon", demo: "https://infinity-hack-plum.vercel.app" }
    },
    {
      id: "splitsync",
      title: "SplitSync AI",
      category: ["ai", "web"],
      event: "PayPal AI Hackathon · 2026",
      status: "Hackathon",
      art: "💸",
      summary: "Splits group expenses from chat messages and receipt photos, then settles the payments.",
      role: "Developer",
      problem: "Splitting shared expenses by hand is tedious and error-prone.",
      solution: "AI turns messages and receipt photos into exact splits, a Settle-Up agent plans the payments, and PayPal settles them.",
      highlights: ["Chat- and receipt-driven expense splitting", "Settle-Up payment agent", "PayPal settlement"],
      stack: ["Python", "LLMs", "PayPal API"],
      links: { github: "https://github.com/QURSAM-70179225/split-sync-ai", demo: "https://split-sync-ai.onrender.com" }
    },
    {
      id: "safepath",
      title: "SafePath AI",
      category: ["hack", "ai", "web"],
      event: "Alibaba Cloud AI Hackathon × Alkhidmat · Oct 2026",
      status: "Hackathon",
      featured: true,
      art: "🛰️",
      tagline: "Built solo. Streams live hazard data and reroutes people to safety in real time.",
      summary: "Solo-built disaster response platform with live data streaming and AI-driven evacuation routing.",
      role: "Solo Developer",
      problem: "During floods and emergencies, people and responders lack live, reliable information about which routes are safe.",
      solution: "An end-to-end system that streams live situation data over WebSockets and uses AI model APIs to recalculate safe evacuation routes as conditions change.",
      highlights: [
        "Built the whole platform solo: React client, FastAPI backend and WebSocket streaming layer",
        "Connected real-time AI model endpoints for adaptive evacuation routing",
        "Presented at the Alibaba Cloud AI Hackathon regional evaluation"
      ],
      stack: ["React", "FastAPI", "WebSockets", "AI APIs", "Python"],
      links: {}
    },
    {
      id: "studybuddy",
      title: "Study Buddy",
      category: ["hack", "ai"],
      event: "Hacktoberfest Hack Day · University of Lahore · Oct 2026",
      status: "Hackathon",
      featured: true,
      art: "📚",
      tagline: "Drop in your notes, get a study guide and a quiz — powered by Gemma 4.",
      summary: "Flutter mobile app that turns notes into study guides and dynamic quizzes using Google Gemma 4.",
      role: "Full-Stack Developer",
      problem: "Students spend more time organizing material than actually revising it.",
      solution: "A cross-platform app that synthesizes study guides automatically and generates adaptive quizzes from the learner's own content.",
      highlights: [
        "Built the cross-platform Flutter client",
        "Integrated Gemma 4 through the Gemini API for guide synthesis and quiz generation",
        "Awarded the DEV Attendee Badge"
      ],
      stack: ["Flutter", "Dart", "Gemma 4", "Gemini API"],
      links: {}
    },
    {
      id: "billanalytics",
      title: "Smart Bill Analytics Pipeline",
      category: ["hack", "ai"],
      event: "Women Tech Quest 2026 · 10Pearls Lahore",
      status: "Hackathon",
      summary: "OCR + multi-turn Q&A pipeline that structures unstructured utility invoices.",
      role: "Developer",
      problem: "Utility bills arrive as scanned, inconsistent documents that are hard to analyze or ask questions about.",
      solution: "An automated pipeline that extracts invoice fields with OCR, structures them in Pandas, and lets users ask follow-up questions in a chat interface.",
      highlights: [
        "OCR extraction into structured tables",
        "Multi-turn Q&A over extracted data with Gemini 3.5 Flash-Lite",
        "Interactive Streamlit interface"
      ],
      stack: ["Python", "Streamlit", "Gemini API", "Pandas", "OCR"],
      links: {}
    },
    {
      id: "sentiment",
      title: "AI Sentiment & Customer Insight Engine",
      category: ["hack", "ai"],
      event: "Skkillo AI Challenge · Aug 2026",
      status: "Hackathon",
      summary: "Async microservice for sentiment scoring and intent classification of customer feedback.",
      role: "Backend Developer",
      problem: "Businesses collect large volumes of customer text but can't quickly tell how people feel or what they want.",
      solution: "A FastAPI microservice that scores sentiment and classifies intent asynchronously, returning validated, structured insights.",
      highlights: [
        "Asynchronous request handling for high throughput",
        "Strict schemas with Pydantic",
        "LLM-based classification via OpenAI APIs"
      ],
      stack: ["Python", "FastAPI", "Pydantic", "OpenAI API"],
      links: {}
    },
    {
      id: "dreamverse",
      title: "DreamVerse AI",
      category: ["ai", "web"],
      event: "Personal Project · 2026",
      status: "Live",
      featured: true,
      art: "🌌",
      tagline: "A 3D world where an AI mentor helps you design your future. Live now.",
      summary: "Immersive AI life-simulation web app: a 3D world, an AI mentor called Nova, goal roadmaps and XP. Live on Netlify.",
      role: "Full-Stack Developer",
      problem: "Career and life planning tools feel static and uninspiring for students.",
      solution: "An interactive 3D world where users design goals, get guidance from the AI mentor Nova, follow roadmaps and earn XP as they progress.",
      highlights: [
        "3D world built with React Three Fiber",
        "AI mentor powered by an open-weight LLM via Groq",
        "JWT auth, MongoDB Atlas and gamified progress",
        "Deployed: frontend on Netlify, API on Render, email via Brevo"
      ],
      stack: ["React", "Vite", "Tailwind", "Three.js", "Node.js", "MongoDB", "Groq"],
      links: { github: "https://github.com/QURSAM-70179225/Dream-Verse", demo: "https://dreamverseai.netlify.app" }
    },
    {
      id: "skillforge",
      title: "SkillForge",
      category: ["ai"],
      event: "Open Source · 2026",
      status: "Open Source",
      summary: "Open-weight agent harness that generates structured SKILL.md files with local Gemma models.",
      role: "Co-Developer",
      problem: "Writing and maintaining reliable skill files for AI agents is slow and error-prone.",
      solution: "A CLI agent harness that reads a local repository and generates, validates and repairs structured SKILL.md files using open-weight models running locally.",
      highlights: [
        "Runs fully locally with Gemma open-weight models via Ollama",
        "Custom agent harness with automated validation",
        "Tested with pytest"
      ],
      stack: ["Python", "Gemma", "Ollama", "pytest"],
      links: {}
    },
    {
      id: "prompt",
      title: "Prompt Engineering Showcase",
      category: ["ai"],
      event: "TechNova Internship",
      status: "Shipped",
      summary: "Zero-shot, few-shot and chain-of-thought prompts across 10 real use cases.",
      role: "GenAI Intern",
      problem: "LLM output quality varies hugely depending on how prompts are written.",
      solution: "A documented library of optimized prompt patterns tested across 10 API use cases.",
      highlights: ["10 documented use cases", "Compared zero-shot, few-shot and chain-of-thought strategies"],
      stack: ["Python", "LLM APIs", "Prompt Engineering"],
      links: { github: "https://github.com/QURSAM-70179225/prompt-engineering-showcase" }
    },
    {
      id: "story",
      title: "AI Story & Content Generator",
      category: ["ai", "web"],
      event: "TechNova Internship",
      status: "Shipped",
      summary: "Web app that generates stories, blogs and poems with user-defined structure.",
      role: "GenAI Intern",
      problem: "Writers need a fast starting point that still respects their tone and format.",
      solution: "A content engine that turns LLM output into structured stories, blogs and poems from flexible user constraints.",
      highlights: ["Configurable genre, length and structure", "API-based generation"],
      stack: ["Python", "LLM APIs", "HTML/CSS"],
      links: { github: "https://github.com/QURSAM-70179225/TechNova-ai-story-generator" }
    },
    {
      id: "summarizer",
      title: "AI Text Summarizer",
      category: ["ai"],
      event: "TechNova Internship",
      status: "Shipped",
      summary: "NLP summarization tool built on Hugging Face pipelines.",
      role: "GenAI Intern",
      problem: "Long articles and reports take too long to read in full.",
      solution: "A web interface over pre-trained Hugging Face models that produces concise, accurate summaries.",
      highlights: ["Pre-trained transformer pipelines", "Real-time summarization"],
      stack: ["Python", "Hugging Face", "NLP"],
      links: { github: "https://github.com/QURSAM-70179225/Novatech_ai-text-summarizer" }
    },
    {
      id: "evac",
      title: "Automated Zone Evacuation System",
      category: ["uol"],
      event: "University of Lahore",
      status: "Shipped",
      summary: "Embedded robot that navigates and evacuates zones using sensor-based pathfinding.",
      role: "Hardware & Firmware",
      problem: "Evacuation paths must adapt instantly to obstacles in hazardous areas.",
      solution: "A 3D robot whose microcontroller reads distance sensors and overrides its path to avoid obstacles in real time.",
      highlights: ["Microcontroller programming", "Asynchronous sensor processing", "Real-time obstacle avoidance"],
      stack: ["Embedded Systems", "Microcontrollers", "Sensors"],
      links: {}
    },
    {
      id: "school",
      title: "School Management System",
      category: ["uol"],
      event: "University of Lahore",
      status: "Shipped",
      summary: "OOP application for students, staff and grading with role-based access.",
      role: "Developer",
      problem: "Schools juggle records, access rules and grading across disconnected files.",
      solution: "A layered C++ application applying strict OOP design for secure data access and grading workflows.",
      highlights: ["Class-based architecture", "Multi-user access rules"],
      stack: ["C++", "OOP"],
      links: {}
    },
    {
      id: "crypto",
      title: "Encryption & Decryption Tool",
      category: ["uol"],
      event: "University of Lahore",
      status: "Shipped",
      summary: "Security tool implementing classic encryption algorithms, in OOP and functional versions.",
      role: "Developer",
      problem: "Understanding encryption requires implementing the algorithms, not just using libraries.",
      solution: "Two implementations of core cipher algorithms: one object-oriented, one purely functional.",
      highlights: ["Core cipher algorithms", "OOP and functional versions compared"],
      stack: ["C++", "Algorithms"],
      links: {}
    },
    {
      id: "moodcanva",
      title: "Mood Canva",
      category: ["web"],
      event: "Personal Project",
      status: "Shipped",
      summary: "Responsive vanilla-JS web app with modern UI patterns.",
      role: "Frontend Developer",
      problem: "A simple, fast mood-board experience that works on any device.",
      solution: "A fully responsive frontend built from scratch with no frameworks.",
      highlights: ["Cross-browser responsive layout", "Vanilla JavaScript interactivity"],
      stack: ["JavaScript", "HTML5", "CSS3"],
      links: {}
    }
  ],

  experience: [
    { date: "Nov 2026 – Present", title: "Co-Founder", org: "PaaniPulse", type: "Startup", icon: "fa-seedling",
      points: ["Co-founded a voice-first smart-irrigation service for solar-pump farmers; designed safety checks for remote pump control"] },
    { date: "Aug 2026 – Present", title: "Operations Team", org: "TEDx University of Lahore", type: "Part-time · On-site", icon: "fa-microphone-alt",
      points: ["Event logistics, attendee management and venue execution for 500+ attendees"] },
    { date: "Aug 2026 – Oct 2026", title: "Fellow", org: "Alkhidmat Foundation Pakistan", type: "Fellowship · On-site", icon: "fa-laptop-code",
      points: ["Intensive program in prompt engineering, software product design and technology entrepreneurship"] },
    { date: "Jul 2026 – Sep 2026", title: "Intern", org: "Alkhidmat Foundation Pakistan", type: "Internship · Hybrid", icon: "fa-database",
      points: ["Summer internship in Lahore"] },
    { date: "Jun 2026 – Aug 2026", title: "Generative AI Intern", org: "TechNova", type: "Internship", icon: "fa-brain",
      points: ["Built LLM-powered tools: story generator, summarizer and prompt library"] },
    { date: "Jun 2026 – Jul 2026", title: "Python Programming Intern", org: "Decodelabs", type: "Remote internship", icon: "fa-code",
      points: ["Python automation and problem-solving projects"] },
    { date: "May 2026", title: "Volunteer Field Assistant", org: "World Health Organization (WHO)", type: "Volunteer", icon: "fa-hand-holding-medical",
      points: ["Supported a public health awareness campaign"] },
    { date: "2025", title: "IT Summer Intern", org: "BugsLink TECH", type: "On-site", icon: "fa-shield-alt",
      points: ["Hands-on IT support and systems work"] }
  ],

  achievements: [
    { icon: "fa-rocket", color: "purple", date: "2026", title: "NASA Space Apps Challenge", org: "Global participant",
      text: "Took part in the world's largest annual hackathon, building a solution to a NASA open challenge with open data." },
    { icon: "fa-money-bill-wave", color: "gold", date: "2026", title: "PayPal AI Hackathon", org: "Participant · SplitSync AI",
      text: "Built SplitSync AI: splits group expenses from chat and receipts, with a Settle-Up agent that settles payments through PayPal." },
    { icon: "fa-trophy", color: "gold", date: "Nov 2026", title: "2nd Place — Riphah Computing Cup AI Hackathon", org: "Riphah International University · 40+ teams",
      text: "Led a two-person team across four AI and data tasks: brief-to-tickets, developer tooling, association rule mining and near-duplicate detection." },
    { icon: "fa-file-alt", color: "cyan", date: "In progress · 2026", title: "Research Paper (IEEE format)", org: "The University of Lahore",
      text: "AI-Assisted Generation, Validation, and Accessibility Compliance of Engineering Data Visualizations. To be submitted for publication." },
    { icon: "fa-medal", color: "green", date: "Nov 2026", title: "3rd Place — The Infinity Hack '26", org: "Infinity Wave × The University of Lahore",
      text: "Led a team of four to build NovaWorks CRM, an AI that turns meeting transcripts into validated projects and tasks." },
    { icon: "fa-award", color: "gold", date: "Sept 2026", title: "Honhaar Scholarship Recipient", org: "Merit award · BS Information Engineering Technology",
      text: "Full merit-based scholarship for top academic performance in Information Engineering Technology." },
    { icon: "fa-laptop-code", color: "green", date: "Jul – Oct 2026", title: "Alkhidmat Fellowship & Internship", org: "Alkhidmat Foundation",
      text: "6-week intensive program in prompt engineering, software product design and technology entrepreneurship." },
    { icon: "fa-microphone-alt", color: "red", date: "Aug 2026 – Present", title: "TEDx Operations Team", org: "TEDx The University of Lahore",
      text: "Coordinated event logistics, attendee management and venue execution for 500+ attendees." },
    { icon: "fa-globe", color: "purple", date: "2025", title: "Aspire Leaders Scholar", org: "Aspire Institute (Harvard-founded)",
      text: "Completed global leadership and critical-thinking modules in a competitive international cohort." },
    { icon: "fa-medal", color: "gold", date: "Competitions", title: "1st Place — Omecta Quiz", org: "6th Place — International Essay Competition",
      text: "Recognized for analytical reasoning and written communication." }
  ],

  // image: file in the repo shown when the card is clicked (optional)
  certifications: [
    { title: "Full-Stack & Python Specializations", org: "REST APIs, databases, async Python" },
    { title: "Aspire Leaders Program", org: "Aspire Institute · Aug 2025", image: "aspire_cert.jpg" },
    { title: "Programming for Everybody (Getting Started with Python)", org: "University of Michigan · Jun 2025", image: "python_cert.jpg" },
    { title: "HTML, CSS & JavaScript for Web Developers", org: "Johns Hopkins University · Jun 2025", image: "web_cert.jpg" },
    { title: "Foundations of Digital Marketing & E-commerce", org: "Google · Jun 2025", image: "google_cert.jpg" },
    { title: "Developing Interpersonal Skills", org: "IBM · May 2025", image: "ibm_cert.jpg" },
    { title: "Effective Problem-Solving & Decision-Making", org: "UC Irvine · Apr 2025", image: "problemsolving_cert.jpg" },
    { title: "Leadership Skills", org: "IIM Ahmedabad · Jun 2024", image: "leadership_cert.jpg" },
    { title: "Training and Learning Online", org: "University of Leeds · Jul 2024", image: "leeds_cert.jpg" },
    { title: "Finding Your Professional Voice: Confidence & Impact", org: "University of London · Jul 2024", image: "london_cert.jpg" },
    { title: "Understanding Basic SQL Syntax", org: "Coursera Project Network · Jun 2025", image: "sql_cert.jpg" },
    { title: "Introduction to HTML", org: "Coursera Project Network · Apr 2025", image: "html_cert.jpg" },
    { title: "Build a Free Website with WordPress", org: "Coursera Project Network · Dec 2024", image: "wordpress_cert.jpg" },
    { title: "Introduction to Microsoft Excel", org: "Coursera Project Network · Aug 2024", image: "excel_cert.jpg" },
    { title: "Organize Yourself as a Remote Worker", org: "Coursera Guided Project · Jul 2024", image: "remotework_cert.jpg" },
    { title: "Google Ads for Beginners", org: "Coursera Project Network · Jul 2024", image: "googleads_cert.jpg" },
    { title: "Skillful & Determinant Leadership Course", org: "Khrews · Certificate of Appreciation", image: "khrews_cert.jpg" },
    { title: "World Water Day Webinar", org: "University of Chakwal × Skillistan × PCRWR · Mar 2024", image: "waterday_cert.jpg" }
  ]
};
