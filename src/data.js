// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Kai Yi Ji',
  role: 'Software engineer & global health modeller',
  location: 'Oxford, United Kingdom',
  rightToWork: 'UK Settled Status · no sponsorship needed',
  intro:
    'I build production software — payment systems, AI products, mobile apps — and I am now applying that engineering to mathematical and economic modelling for global health at the University of Oxford.',
  email: 'kaijiyi123@gmail.com',
  altEmail: 'kejinko012@gmail.com',
  links: {
    github: 'https://github.com/kaiji123',
    linkedin: 'https://www.linkedin.com/in/kai-yi-ji-048b91210',
    upwork: 'https://www.upwork.com/freelancers/~013603b24909059e4e',
    itch: 'https://kaigets123.itch.io',
    blog: 'https://kyjresearch.com/',
  },
};

export const stats = [
  { value: '5+', label: 'years shipping software' },
  { value: '200k+', label: 'businesses served by systems I contributed to' },
  { value: '50k', label: 'students on university systems I contributed to' },
  { value: '15k+', label: 'patients using a digital health suite I contributed to' },
  { value: '99.95%', label: 'uptime on payment workflows I engineered' },
  { value: '30+', label: 'projects, papers & books' },
];

export const experience = [
  {
    company: "University of Oxford · Nuffield Department of Medicine · St Hilda's College",
    role: 'Graduate Student (full-time)',
    period: 'Oct 2026 – present',
    place: 'Oxford, United Kingdom · On-site',
    points: [
      'Full-time MSc in Modelling for Global Health, run by the Nuffield Department of Medicine; member of St Hilda’s College.',
      'Training in mathematical modelling of infectious diseases, medical statistics, data science and health economics, in R.',
    ],
  },
  {
    company: 'Outlier · Scale AI',
    role: 'AI Agent Evaluation Trainee',
    period: 'Apr 2026',
    place: 'Virtual',
    points: [
      'Trained on evaluating OpenClaw AI agents for hallucinations, using a taxonomy of false actions, ungrounded facts, file misreads and skipped verification.',
      'Learned to design multi-step, multi-turn agent tasks grounded in real public use cases, with concrete, verifiable desired outcomes.',
      'Practised writing binary, weighted rubrics against initial trajectories with grounded justifications.',
    ],
  },
  {
    company: 'Fuyu',
    role: 'Freelance Brand Designer & Developer',
    period: 'Sep 2025 – Apr 2026',
    place: 'Bratislava, Slovakia',
    points: [
      'Led the restaurant logo design end to end, from concept to final artwork optimised for signage, menus, digital and packaging.',
      'Delivered a full brand kit: colour palette, typography and usage guidelines.',
      'Automated the restaurant’s menu editing system and designed a higher-converting leaflet.',
    ],
  },
  {
    company: 'Magic Square Systems',
    role: 'Full-stack Developer',
    period: 'Aug 2024 – Sep 2025',
    summary:
      'Chosen for promotion to Tech Lead for ownership of critical client systems and for mentoring.',
    points: [
      'Delivered and maintained client systems across education, healthcare, charity, finance and retail.',
      'Integrated third-party APIs and services, including Stripe and PayPal.',
      'Led an AI-powered Blazor app integrating GPT-4, significantly reducing user query resolution time.',
      'Migrated legacy VB.NET to .NET Core, speeding up API responses and lowering server costs.',
      'Automated background jobs with Hangfire, removing hours of manual processing each week.',
      'Integrated Firestore and AWS storage with a legacy backend; improved cross-platform UI with .NET MAUI.',
      'Built an AI-driven simulated social media app (Next.js, Firestore, OpenAI, Vercel) with CI/CD.',
      'Mentored a junior developer on C# and Blazor architecture.',
    ],
  },
  {
    company: 'Leyuan',
    role: 'Full-stack Developer (part-time)',
    period: 'Mar 2023 – Apr 2024',
    points: [
      'Built APIs with ASP.NET MVC and Razor Pages; secured login with ASP.NET Identity.',
      'Managed SQL Server and optimised data access with Entity Framework Core.',
      'Built the restaurant frontend in React/Next.js, later migrated to Blazor.',
    ],
  },
  {
    company: 'University of Birmingham',
    role: 'Teaching Assistant',
    period: 'Feb 2023 – May 2023',
    points: [
      'Mentored 30+ students building full-stack apps with Node.js, Django, Spring Boot, React and Angular.',
      'Ran workshops on CI/CD, Git workflows and Docker; guided deployments to GCP and DigitalOcean.',
    ],
  },
  {
    company: 'Sky',
    role: 'Software Developer Intern',
    period: 'Jul 2022 – Aug 2022',
    points: [
      'Received a full-time graduate return offer at the end of the internship.',
      'Designed CI/CD pipelines with Jenkins and Terraform; automated deployments with Octopus Deploy.',
      'Handled data ingestion with Google Cloud Pub/Sub and AWS.',
      'Improved observability with Prometheus, Grafana and Jaeger tracing.',
    ],
  },
  {
    company: 'Instant Pickup',
    role: 'Software Developer Intern',
    period: 'Sep 2021 – Oct 2021',
    points: [
      'Built React Native screens from Figma designs for an eco-friendly moving startup, working in agile sprints.',
    ],
  },
  {
    company: 'Independent',
    role: 'Travel Coordinator & Logistics Planner',
    period: 'May 2026 – Jun 2026',
    points: [
      'Planned and ran a 5-city itinerary (Vienna, Budapest, Bratislava, Hallstatt, Prague) across trains, buses and local transit with zero scheduling delays.',
      'Managed a multi-currency budget (EUR, HUF, CZK) and handled language, navigation and real-time itinerary changes.',
    ],
  },
];

export const education = [
  {
    school: 'University of Oxford',
    degree: 'MSc Modelling for Global Health',
    period: 'Oct 2026 – present',
    detail: "Nuffield Department of Medicine · St Hilda's College",
    modules: [
      'Mathematics for Modellers',
      'Introduction to R for Modellers',
      'Foundations in Global Health',
      'Medical Statistics',
      'Data Science',
      'Mathematical Modelling for Infectious Diseases',
      'Introduction to Health Economics',
      'Model Communication',
    ],
  },
  {
    school: 'University of Birmingham',
    degree: 'BSc Computer Science',
    period: '2020 – 2023',
    detail: 'First-Class Honours',
    modules: [
      'Artificial Intelligence',
      'Computer Vision',
      'Advanced Algorithms',
      'Neural Computation',
      'Security of Real-World Systems',
    ],
  },
  {
    school: 'Gymnázium Metodova',
    degree: 'Maturita (A-level equivalent)',
    period: '2016 – 2020',
    detail: 'AAA — Informatics, Mathematics, English',
  },
];

export const research = [
  {
    title: 'Research Notebook',
    kind: 'Blog · kyjresearch.com',
    text: 'My research blog: experiments, results and findings in health modelling, safety and systems.',
    href: 'https://kyjresearch.com/',
  },
  {
    title: 'Analysis of ROC for Edge Detectors',
    kind: 'Paper · arXiv',
    text: 'ROC-based analysis of edge detection methods.',
    href: 'https://arxiv.org/abs/2305.17820',
  },
  {
    title: 'Adaptive Distance Detection and Adaptive Instance Segmentation',
    kind: 'Paper · arXiv',
    text: 'Compares YOLOv5s object detection with a custom semantic segmentation model for spotting enemies in Counter-Strike: Condition Zero, then proposes Adaptive Distance Detection to combine their speed and shape accuracy.',
    href: 'https://arxiv.org/abs/2611.15991',
  },
  {
    title: 'Can Weight-Space Programming Alter Learned Ethical Priorities?',
    kind: 'Paper · arXiv',
    text: 'Edits fitted choice weights in a concept-supervised text model so that breaking a formal pledge needs a larger benefit than breaking an ordinary promise, while keeping factual accuracy. Includes a YOLO11n bias-edit pilot on COCO128.',
    href: 'https://arxiv.org/abs/2611.24330',
  },
  {
    title: 'Searching Beyond ReLU: A Reproducible Exploration of 6,194 Activation Functions',
    kind: 'Paper · Zenodo',
    text: 'Searches 6,194 fixed activation curves in a small network trained on handwritten digits. The leading curve, Blend, scored 98.31% on the test set against 97.03% for ReLU across 20 matched training seeds, though ReLU ran about four times faster at inference on one CPU thread. The results cover a single data split, so whether the gains transfer to other tasks is still open.',
    href: 'https://zenodo.org/records/25845354',
    extra: { label: 'Code', href: 'https://github.com/kaiji123/activationLab' },
  },
  {
    title: 'A Hierarchical Adaptive Standard Gamble for Cross-Species Welfare Valuation',
    kind: 'Paper · Zenodo',
    text: 'A Bayesian adaptive Standard Gamble that learns from previous respondents to pick informative offers, extends to non-human animals through a behavioural gamble, and separates probability weighting from state utility in a two-stage design. Benchmarked against three other elicitation methods in Monte Carlo simulation.',
    href: 'https://zenodo.org/records/24544292',
    extra: { label: 'Code', href: 'https://github.com/kaiji123/HA-SG' },
  },
  {
    title: 'SA-HEACS: Server-Assisted Hybrid Execution and AI-Optimized Cloud Shielding Against Automated Reverse Engineering',
    kind: 'Paper · Zenodo · v2',
    text: 'A hybrid client–server execution model that shields software from automated reverse engineering.',
    href: 'https://zenodo.org/records/23431329',
  },
  {
    title: 'E-scooter Safety',
    kind: 'Paper · Zenodo',
    text: 'Research paper on e-scooter safety, with accompanying code.',
    href: 'https://zenodo.org/records/23383254',
    extra: { label: 'Code', href: 'https://github.com/kaiji123/escooter-safety' },
  },
  {
    title: 'Priority of Verification',
    kind: 'Proposal',
    text: 'A proposal on the priority of verification, in response to OpenAI’s mathematics results.',
    href: 'https://github.com/kaiji123/ai-verif',
  },
];

export const books = [
  { title: "The Indie Builder's Playbook", note: 'A guide for independent makers' },
];

// category: web | ai | research | mobile | games | tools
// research: experiments that test a paper's claims or run a general test.
// featured: true puts a project first, with a highlighted card.
export const projects = [
  { name: 'Coditut', featured: true, cat: 'tools', text: 'Open-source step-through visual traces of 199 coding interview problems across 19 patterns, with quizzes, drills and spaced repetition, plus quant, Pandas and C++ practice. Every trace is tested against the Python on screen. Formerly Trace Lab.', tech: ['JavaScript', 'Python', 'C++', 'Node.js', 'PWA', 'Open source'], href: 'https://github.com/kaiji123/coditut' },
  { name: 'OpenDAG', featured: true, cat: 'ai', text: 'Open dataset of causal DAGs from epidemiology papers. NVIDIA Nemotron extracts each study’s DAG, flags missing confounders and verifies them against the paper; Tavily finds evidence. Built for the Nebius × NVIDIA Global AI Hackathon.', tech: ['Python', 'Nemotron', 'Nebius Token Factory', 'Tavily', 'networkx'], href: 'https://github.com/kaiji123/openDAG', extra: { label: 'Live demo', href: 'https://opendag.onrender.com' } },
  { name: 'Anomality', featured: true, cat: 'ai', text: 'Weekly anomaly report for stocks and crypto: how much prices could move this week, from a crash-proofed regime-gated model that beat the simple baseline in 29 of 30 out-of-sample periods since 2019.', tech: ['Python', 'Time series', 'Mixture of experts', 'Backtesting'], href: 'https://github.com/kaiji123/Anomality' },
  { name: 'Plantago', featured: true, cat: 'ai', text: 'Turns a PayPal donation into food grown or bought as close as possible to people in need in northern Kenya. An AI planner compares buying food now with sending drought-tolerant seed, then growers are paid directly with PayPal Payouts on a public ledger. Built for the PayPal AI Hackathon.', tech: ['TypeScript', 'React', 'Express', 'SQLite', 'PayPal APIs', 'DeepSeek'], href: 'https://github.com/kaiji123/Plantago' },
  { name: 'ModMap', featured: true, cat: 'web', text: 'Word filters see messages; ModMap sees the mob. Maps who is replying to and mentioning whom in live Twitch chat, flags coordinated targeting with evidence, and lets moderators ban or time out a whole raid at once. Built for the Codex × TwitchCon hackathon.', tech: ['TypeScript', 'React', 'Express', 'Socket.IO', 'Twitch EventSub'], href: 'https://github.com/kaiji123/Modmap' },
  { name: 'FarmOS', featured: true, cat: 'web', text: 'Offline-first farm management dashboard built with two Oxford postdoctoral researchers. Turns field, soil-probe and weather data into prioritised farming tasks, with disease-risk maps, a profit-aware fertiliser model and PDF compliance packs for UK SFI/ELM schemes.', tech: ['TypeScript', 'React', 'Vite', 'YOLOS-tiny', 'Service workers'], extra: { label: 'Live demo', href: 'https://farmos-ogos.onrender.com/' } },
  { name: 'Stackyard', featured: true, cat: 'tools', text: 'No-code card-stack maker inspired by 1987 tools like HyperCard. Put text, pictures and buttons on cards, link them with dropdown actions, draw and animate pixel art, and export the whole stack as one self-contained HTML file that runs offline forever and doubles as the save file. Built with Kiro for Kiroween 2026.', tech: ['TypeScript', 'Vite', 'Vitest', 'fast-check', 'Playwright', 'Kiro'], href: 'https://github.com/kaiji123/stackyard', extra: { label: 'Live demo', href: 'https://stackyard.kaigets123.workers.dev/' } },
  { name: 'CompartModels', featured: true, cat: 'ai', text: 'Draw a compartmental epidemic model (SIR, SEIR, vector-borne and more) as boxes and arrows and get ready-to-run R/deSolve code. Output is deterministic and byte-identical every time, expressions are validated before code is generated, and a searchable library of 118 models from the literature is solved in R by the test suite.', tech: ['JavaScript', 'Astro', 'R', 'deSolve', 'node:test'], href: 'https://github.com/kaiji123/sir-models', extra: { label: 'Live demo', href: 'https://compartmodels.com' } },
  { name: 'VidPop', featured: true, cat: 'ai', text: 'Search, discover and verify information at the exact moment it appears in a video. Gemini Nano scans the transcript on-device for checkable claims and products, then a card pops up at the exact timestamp with a verdict already fact-checked by cloud Gemini with Google Search grounding, and a cited answer opens inside the video. Built for Google’s #BuildHybridAI 2026 hackathon.', tech: ['TypeScript', 'React', 'Vite', 'Gemini Nano', 'Firebase AI Logic', 'Google Search grounding'], href: 'https://github.com/kaiji123/vidpop', extra: { label: 'Live demo', href: 'https://vidpop-ee91f.web.app' } },
  { name: 'DraftLab', cat: 'ai', text: 'League of Legends pro draft tool: pick and ban on a draft board, see what pros are likely to do next, and explore the draft as a tree of likely next moves with win chances, including Fearless series and step-by-step replays of real pro games. On the newest 20% of games, held out by date, it ranks the actual next pick in its top 10 54.3% of the time, against 34.2% for a most-popular baseline. Seven win-prediction models, up to XGBoost and a graph neural network, are benchmarked honestly: none clearly beats a side-only baseline. Built for the Cloud9 × JetBrains “Sky’s The Limit” 2026 hackathon.', tech: ['Python', 'JavaScript', 'XGBoost', 'Bayesian logistic regression', 'GNN', 'GRID esports data'], href: 'https://github.com/kaiji123/leagueGGdraft' },
  { name: 'Testing Plato’s Key', cat: 'research', text: 'Experiment replicating Plato’s Key cross-model activation swaps with smaller public models: a map from Qwen2.5-0.5B into SmolLM2-360M, tested on LAMA T-REx facts. The protocol was locked before held-out results. The fitted map gave 3 intended answers in 204 swaps against 1 for a shuffled control (+0.98 points, 95% CI −2.17 to +4.09), ruling out the prespecified 10-point gain, with exact identity checks, donor-substitution controls and a scoring audit.', tech: ['Python', 'PyTorch', 'Hugging Face Transformers', 'Interpretability'], href: 'https://github.com/kaiji123/Testing-PlatosKey', extra: { label: 'Report', href: 'https://github.com/kaiji123/Testing-PlatosKey/blob/main/report.md' } },
  { name: 'testETH', cat: 'research', text: 'Benchmarks the two October 2026 preprints claiming 3-SAT can be solved in subexponential time, which would make the Exponential Time Hypothesis false: Anthropic’s, and OpenAI’s as reconstructed from a published critique. Every runnable form of both algorithms is timed as an exact #3-SAT counter, checked against DPLL on every instance, and every one is slower than brute force. On the hardest random 3-SAT, Anthropic’s level 0 grows like 1.97ⁿ and is about 300× slower than brute force at n = 22, and OpenAI’s naive form grows like 2.12ⁿ. Both claimed speed-ups only begin at astronomically large n, so no feasible benchmark can show them.', tech: ['Python', 'SAT solving', 'Benchmarking', 'Complexity theory'], href: 'https://github.com/kaiji123/testETH', extra: { label: 'Results', href: 'https://github.com/kaiji123/testETH/blob/main/perf_results.md' } },
  { name: 'Blender vs Forma', cat: 'research', text: 'Compares 3D game assets modelled in Blender with the same shapes generated from short text recipes by Sculta, a headless modelling engine, inside two small Godot arcade games. Across 24 passes with the order alternated, frame times were the same within run-to-run noise. The Sculta GLBs were 43–45% smaller and loaded slightly faster, but only the Blender files carried UVs. A follow-up 100-building city with UVs off for both cut the saving to 1.15%, and Blender gave the smallest complete ZIP. Shipping the recipes and generating models on first launch saved 97.5% of model bytes, but bundling Node.js nearly doubled the download.', tech: ['Godot 4', 'GDScript', 'Blender', 'Sculta', 'Python', 'Benchmarking'], href: 'https://github.com/kaiji123/test-forma', extra: { label: 'Report', href: 'https://github.com/kaiji123/test-forma/blob/main/REPORT.md' } },
  { name: 'Rattle vs C', cat: 'research', text: 'Compares Anthropic’s preview Rattle compiler, using its Rust dialect, with C and GCC in a small group-ticket app, where a shared Python HTTP server launches a fresh native worker for each quote. In one local run at -O3, Rattle took about 28× as long to build and made a binary 10× larger, but its median request took 1.77 ms against 2.71 ms and its 20-million-quote batch ran 30% faster. Both compilers rejected a misspelled variable and a type error, and both accepted changing >= to >, which charges $100 instead of $80 for ten seats. A Rattle contract on the price rule proved the correct version and left an open proof goal for the mutant, though a focused test caught the same bug.', tech: ['Rattle', 'C', 'GCC', 'Python', 'Formal verification', 'Benchmarking'], href: 'https://github.com/kaiji123/rattle-bench' },
  { name: 'AnchorMap Audit', cat: 'research', text: 'Independent audit of AnchorMap, a method for drawing high-dimensional data as 2-D maps. Rechecks the authors’ published benchmark scores and adds 260 fresh CPU maps across ten test cases. The advantage over default UMAP and openTSNE on broad distance order held up, but on the four real datasets I ran, it was essentially tied with its closest rival, MERIDIAN. The closest group on the map was the true closest in only 101 of 174 checks, and AnchorMap repeatedly failed to unfold a Swiss roll sampled at 2,000 points or fewer. Also found a scoring error on the project page that understated AnchorMap’s own results.', tech: ['Python', 'NumPy', 'SciPy', 'scikit-learn', 'Dimensionality reduction', 'Benchmarking'], href: 'https://github.com/kaiji123/testAnchormap', extra: { label: 'Report', href: 'https://github.com/kaiji123/testAnchormap/blob/main/output/pdf/AnchorMap-audit.pdf' } },
  { name: 'SearchVizu', cat: 'web', text: 'Research visualisation studio with 51 interactive explainers of landmark papers and classic science, from gravitational waves to enzyme kinetics. Each has its own page with references, stated limitations and a versioned embed for other sites. Three rerun the original analysis in the browser from published data: Hopfield’s 1982 memory experiment, the 60 supernovae behind the discovery of cosmic acceleration (the refit matches the paper’s Table 3) and LIGO’s GW150914 detection. Researchers can request a bespoke visualisation through an intake form.', tech: ['TypeScript', 'Next.js', 'React', 'React Three Fiber', 'Tailwind', 'Resend'] },
  { name: 'MamaFil', cat: 'ai', text: 'Maternal and neonatal healthcare tool for low-resource settings, built for rural Vanga in the Democratic Republic of the Congo, with an AI assistant powered by Claude. Won the Greatest Impact Award at the Digital Health & AI in Low-Resource Settings Hackathon at the University of Oxford.', tech: ['React', 'Vite', 'Claude API', 'Zod'], href: 'https://github.com/kaiji123/MamaFil' },
  { name: 'Bumphole', cat: 'web', text: 'Route risk assessment for e-scooter riders: scores a journey on bumps, potholes and traffic levels so riders can spot road hazards before they set off. Built in six hours with AI-assisted tools at the OX1 × MunOx Zero Friction Hackathon, where it was a pitch finalist.', tech: ['Lovable', 'AI-assisted development'], extra: { label: 'Live demo', href: 'https://oxford-bump-scout.lovable.app' } },
  { name: 'MediSim', featured: true, cat: 'ai', text: 'Simulates real-time patient scenarios so aspiring doctors can practise for OSCE exams, with interactive feedback.', tech: ['Expo', 'React Native', 'Django'] },
  { name: 'MediSim Desktop', cat: 'ai', text: 'Desktop OSCE simulator using the latest LLMs, tuned for speed vs. quality, with video playback for realistic practice.', tech: ['PySide', 'LLMs'] },
  { name: 'BsFinancials', cat: 'ai', text: 'Converts bank statements to CSV and highlights accounting, auditing and legal insights with GPT. Also published as an API on RapidAPI.', tech: ['Svelte', 'Supabase', 'Stripe', 'OpenAI'] },
  { name: 'AID / ADD', cat: 'ai', text: 'Computer vision model unifying instance segmentation, semantic segmentation and object detection.', tech: ['PyTorch', 'TensorFlow', 'Keras'] },
  { name: '3danimate', cat: 'ai', text: 'Agent skill that animates rigged humanoids in 3D — plays, blends and renders mocap clips frame-accurately.', tech: ['Remotion', 'three.js', 'react-three-fiber'], href: 'https://github.com/kaiji123/3danimate' },
  { name: 'JML', cat: 'ai', text: 'Machine learning algorithms such as linear regression and k-NN, written from scratch in Java.', tech: ['Java'] },
  { name: 'Reactive Stream Processor', cat: 'web', text: 'Real-time ingestion, processing and visualisation pipeline, containerised end to end.', tech: ['Scala', 'Akka Streams', 'Kafka', 'InfluxDB', 'Grafana'] },
  { name: 'Trado', cat: 'web', text: 'Trading platform with hot-stock tracking, portfolio management and buy/sell simulation.', tech: ['FastAPI', 'Next.js', 'Tailwind', 'Alpaca API'] },
  { name: 'Tichit', cat: 'web', text: 'Reddit-style communities with moderator tools, role-based access and tuned JPA queries for high load.', tech: ['Spring Boot', 'Hibernate', 'Angular', 'JWT'] },
  { name: 'Gettit', cat: 'web', text: 'Social app with JWT auth, posts, comments and voting.', tech: ['Django', 'React', 'MySQL', 'Docker'] },
  { name: 'JabberSocial', cat: 'web', text: 'Twitter-style client/server app with live feeds and message broadcasting over TCP sockets.', tech: ['JavaFX', 'Sockets', 'JDBC'] },
  { name: 'GeoQuiz', cat: 'web', text: 'Team-led geography quiz with secure login, CI/CD and cloud deployment.', tech: ['Node.js', 'Express', 'MongoDB', 'OAuth'] },
  { name: 'TourChat', cat: 'web', text: 'Helps tourists and tour guides communicate.', tech: ['Messaging'] },
  { name: 'Aplijob', cat: 'web', text: 'Private project — details available on request.', tech: ['Private'] },
  { name: 'Codeplat', cat: 'web', text: 'Private project — details available on request.', tech: ['TypeScript', 'Private'] },
  { name: 'PromptMono', cat: 'web', text: 'Full-stack monorepo for iterating on Stripe integrations, charts, CMS-like editors and real-time bots.', tech: ['Next.js', 'Node.js', 'Expo', 'Python'] },
  { name: 'Gamer Deals', cat: 'web', text: 'Tracks the latest game deals and lets you save favourites.', tech: ['PHP', 'MySQL', 'React'] },
  { name: 'Wordle', cat: 'web', text: 'A simple Wordle web app.', tech: ['EJS'] },
  { name: 'Rust PDF Service', cat: 'tools', text: 'PDF generation API served on Coolify.', tech: ['Rust', 'Actix', 'Serde', 'Typst'] },
  { name: 'WooCommerce Brand Pages', cat: 'tools', text: 'WordPress plugin that automatically creates pages for product brands.', tech: ['PHP', 'WordPress'] },
  { name: 'YouTube Speed Control', cat: 'tools', text: 'Chrome extension to change video speed by drag, voice or text.', tech: ['JavaScript'] },
  { name: 'Akaunting contribution', cat: 'tools', text: 'Reported setup issues and proposed improvements to the open-source accounting app.', tech: ['Open source'], href: 'https://github.com/akaunting/akaunting/issues/3319' },
  { name: 'DoomStop', featured: true, cat: 'mobile', text: 'Android app that caps doomscrolling: pick your study app and your distraction apps (YouTube, TikTok, Instagram), set a short limit, and when time runs out it sends you straight back to studying. A floating countdown sits over the distraction apps, switching away and back doesn’t reset the timer, and it only counts while the screen is on. No account, no internet permission, no ads. 97 downloads across 30 countries in its first week.', tech: ['Kotlin', 'Jetpack Compose', 'Android'], extra: { label: 'Website', href: 'https://doomscrollstopper.com' } },
  { name: 'KaiSwift', cat: 'mobile', text: 'Modular iOS monorepo of reusable UI modules (chat, image viewer, browser) — prototypes 3× faster.', tech: ['Swift', 'iOS'] },
  { name: 'KaiAndroid', cat: 'mobile', text: '5+ Android apps (chat, ordering, email, podcast, news) sharing core UI libraries.', tech: ['Jetpack Compose', 'Hilt', 'Room', 'Flow'] },
  { name: 'Drivy', cat: 'mobile', text: 'Helps you pass the driving theory test.', tech: ['Flutter'] },
  { name: 'Voice Recorder', cat: 'mobile', text: 'Android voice recording app.', tech: ['Kotlin'] },
  { name: 'Pearlfall', cat: 'games', text: 'Peg-drop arcade game: drop pearls through eight reefs, scoring points and lighting rings to restore each one. Every peg pays once per dive and grows stronger for later dives. Stars raise the multiplier, teal pegs give back mid-dive pushes and landing in a bay multiplies the haul. Later reefs add a roaming triple bay, reversing currents, drifting rows and required glowing rings. You pick one of three relics after each reef, and the voyage saves after every dive. A headless test mode plays 50 random voyages, then checks campaign completion, input, retries and save recovery.', tech: ['Godot 4', 'GDScript'], href: 'https://github.com/kaiji123/pearlfall' },
  { name: 'Magia Fighter', cat: 'games', text: 'A fighting game published on itch.io.', tech: ['Game'], href: 'https://kaigets123.itch.io/magia-fighter' },
  { name: 'Mafia Chess', cat: 'games', text: 'A chess variant with a mafia twist. Trailer made with HyperFrames.', tech: ['Game'], href: 'https://kaigets123.itch.io/mafia-chess', extra: { label: 'Trailer', href: 'https://www.youtube.com/watch?v=TK5Tt2fp23o' } },
  { name: 'Alz', cat: 'games', text: 'A game published on itch.io.', tech: ['Game'], href: 'https://kaigets123.itch.io/alz' },
  { name: 'Radial Menu', cat: 'games', text: 'A Unity asset package for radial menus.', tech: ['Unity', 'C#'] },
  { name: 'Canvas', cat: 'games', text: 'Multiplayer drawing game.', tech: ['Python', 'Pygame', 'Sockets'] },
  { name: 'Game of Life', cat: 'games', text: "Conway's Game of Life in Haskell.", tech: ['Haskell'] },
];

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & Health' },
  { id: 'research', label: 'Research & Experiments' },
  { id: 'web', label: 'Web & Systems' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'games', label: 'Games' },
  { id: 'tools', label: 'Tools & OSS' },
];

export const channels = [
  { name: 'KaiGetsTech', href: 'https://www.youtube.com/@KaiGetsTech' },
  { name: 'KaiGetsEditing', href: 'https://www.youtube.com/@KaiGetsEditing' },
  { name: 'MotionLover', href: 'https://www.youtube.com/@MotionLover-e9w' },
];

export const otherMade = ['ShibaChain — a keychain design'];

export const skills = [
  { group: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'R', 'Java', 'Kotlin', 'Swift', 'Scala', 'Rust', 'Dart', 'C/C++', 'PHP', 'SQL', 'MATLAB'] },
  { group: 'Web & backend', items: ['.NET / ASP.NET Core', 'Blazor', 'React', 'Next.js', 'Angular', 'Vue', 'Svelte', 'Node.js', 'Django', 'FastAPI', 'Spring Boot', 'Laravel'] },
  { group: 'Mobile', items: ['React Native', 'Expo', 'Flutter', '.NET MAUI', 'Jetpack Compose', 'SwiftUI / iOS'] },
  { group: 'Data & AI', items: ['PyTorch', 'TensorFlow', 'Keras', 'Computer vision', 'OpenAI / LLMs', 'Kafka', 'Spark', 'dbt', 'Power BI', 'SSIS / SSRS'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Prometheus', 'Grafana', 'ELK', 'Nginx'] },
  { group: 'Data stores', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'Redis', 'Firestore', 'Supabase', 'InfluxDB'] },
  { group: 'Creative', items: ['Unity', 'Unreal Engine', 'Blender', 'Framer', 'Canva', 'AutoCAD'] },
];

export const awards = [
  {
    title: 'Greatest Impact Award',
    event: 'Digital Health & AI in Low-Resource Settings Hackathon',
    issuer: 'University of Oxford',
    date: 'Nov 2026',
    text: 'Winner of the Greatest Impact Award among 13 teams and 62 participants, for MamaFil, a solution with the potential to improve maternal and neonatal healthcare at scale in low-resource settings, addressing real-world healthcare challenges in Vanga, rural Democratic Republic of the Congo. Co-organised by Oxford Edge, EnSpire, Oxford Global Health Society, Oxford Medical Students’ Society and Oxford MedTech Society.',
  },
  {
    title: 'Finalist — Top 3 Teams',
    event: 'Code the Change Hackathon',
    issuer: 'Code the Change, University of Oxford',
    date: 'Nov 2026',
    text: 'Our team was a top 3 finalist at Code the Change, a one-day hackathon for Oxford students, for building Antes, a flood preparedness prototype that helps emergency teams decide when to issue warnings, plan evacuations and stage resources. We built an operations dashboard that shows forecast uncertainty and risks to communities and infrastructure, plus an iPhone prototype for first responders and residents. The project was inspired by the January 2026 Limpopo floods in Mozambique.',
  },
  {
    title: 'Pitch Finalist — Top 6',
    event: 'OX1 × MunOx Zero Friction Hackathon',
    issuer: 'OX1 & MunOx, University of Oxford',
    date: 'Nov 2026',
    text: 'One of six pitch finalists at the hackathon, sponsored by Lovable and Enspire Oxford. Built Bumphole, a web tool that gives e-scooter riders route risk scores based on bumps, potholes and traffic levels, as a working prototype in six hours with AI-assisted tools, then pitched it to the judging panel.',
  },
  {
    title: 'Read the Machine — Team Special Award',
    event: 'Making Sense Hackathon 2026',
    issuer: 'OxAI, University of Oxford',
    date: 'Nov 2026',
    text: 'Project lead and principal developer of TraceNetwork, an AI project to make AI models and their impact more transparent: ideation, solution design, data engineering, graph network development and model evaluation. The project won awards in three categories.',
  },
  {
    title: 'Data Science — Individual Special Award',
    event: 'Making Sense Hackathon 2026',
    issuer: 'OxAI, University of Oxford',
    date: 'Nov 2026',
    text: 'Awarded for my technical contributions to TraceNetwork, from design and implementation through to delivery.',
  },
  {
    title: 'Applied Semiotics — Individual Special Award',
    event: 'Making Sense Hackathon 2026',
    issuer: 'OxAI, University of Oxford',
    date: 'Nov 2026',
    text: 'Won by a teammate on TraceNetwork, where I was project lead and principal developer: ideation, solution design, data engineering, graph network development and model evaluation. TraceNetwork is an AI project to make AI models and their impact more transparent, and it won awards in three categories.',
  },
];

export const certifications = [
  'Google Cloud Certified Professional Machine Learning Engineer (Dec 2026)',
  'BCG — Introduction to Strategy Consulting Job Simulation (Dec 2026)',
  'BlueDot Impact — Future of AI (Dec 2026)',
  'German British Conference — Certificate of Participation, Delegate, Saïd Business School, Oxford (Nov 2026)',
  'Hack-Nation — Acknowledgment of Participation, Hack-Nation Oxford Hackathon (Nov 2026)',
  'AmplifyME — Finance Accelerator Simulation: Sales & Trading and Asset Management (2026)',
  'AWS Certified Solutions Architect – Associate (2023)',
  'CompTIA Security+ (2024)',
  'Salesforce Certified Administrator (2024)',
  'JPMorgan Chase & Co. Software Engineering Virtual Experience (2023)',
  'MathWorks MATLAB Onramp (2023)',
  'Pragmatic Works — Beginning DAX Functions (2024)',
  'Pragmatic Works — Power Apps Beginner to Pro (2024)',
  'Udemy — Programming in Blazor, ASP.NET Core 5 (2025)',
  'Google — Fundamentals of Digital Marketing',
  'Google Ads Search Certification',
  'Xero Advisor Certified',
  'Diploma in Sales Management',
];

export const languages = [
  { level: 'Native / bilingual', items: ['English', 'Chinese', 'Slovak'] },
  { level: 'Elementary', items: ['French', 'German', 'Japanese'] },
];

export const memberships = [
  { org: 'Cohere Labs Community', role: 'Community Member', dates: 'Dec 2026 – Present' },
  { org: 'Oxford AI Safety Initiative (OAISI)', role: 'Community Member', dates: 'Nov 2026 – Present', school: 'University of Oxford' },
  { org: 'Oxford AI Society (OxAI)', role: 'General Member', dates: 'Nov 2026 – Present', school: 'University of Oxford' },
  { org: 'The Oxford Union Society', role: 'Lifetime Member', dates: 'Nov 2026 – Present', school: 'University of Oxford' },
  { org: 'OX1 Incubator', role: 'Cohort Member', dates: 'Oct 2026 – Present', school: 'University of Oxford' },
  { org: 'Oxford Finance Society (OFS)', role: 'General Member', dates: 'Oct 2026 – Present', school: 'University of Oxford' },
  { org: 'Computer Science Society (CSS)', role: 'Member', dates: 'Sep 2020 – Sep 2021', school: 'University of Birmingham' },
];

export const professionalDevelopment = [
  { title: 'Oxford DevFest 2026', issuer: 'Google Developer Group Oxford', date: 'Dec 2026', text: 'One-day festival on AI-assisted software development and AI startups, with speakers from Google Cloud, Google for Startups Accelerator EMEA and Google Developer Experts.' },
  { title: 'German British Conference 2026 — Delegate', issuer: 'German British Conference · Saïd Business School, Oxford', date: 'Nov 2026', text: 'Delegate at the inaugural German British Conference (27–29 Nov): three days of more than thirty keynotes, panels and firesides across six thematic streams, bringing together leaders from politics, business, academia and the media of both countries, including talks from OpenAI, Reid Hoffman and Conrad Wolfram.' },
  { title: 'How Is AI Governed? Policy Developments in the US and EU', issuer: 'Oxford AI Safety Initiative (OAISI)', date: 'Nov 2026', text: 'Seminar and group exercise on AI regulation and governance frameworks in the US and EU.' },
  { title: 'Masterclass: Making LLMs Dependable', issuer: 'Emily Phuong Nghiem (Meta, ex-Bloomberg)', date: 'Nov 2026', text: 'Taking LLM systems from prototype to dependable product: accuracy, reliability and scale.' },
  { title: 'Talk with Neel Nanda (Google DeepMind)', issuer: 'Mathematical Institute, University of Oxford', date: 'Nov 2026', text: 'Talk by Neel Nanda, who leads the mechanistic interpretability team at Google DeepMind.' },
  { title: 'FIRESIDE: Sovereign AI', issuer: 'Oxford Artificial Intelligence Society (OxAI)', date: 'Nov 2026', text: 'Fireside chat on sovereign AI: how nations build and control their own AI models, compute and data.' },
  { title: 'Distinguished Speaker Seminar with David Baker', issuer: 'Department of Statistics, University of Oxford', date: 'Nov 2026', text: 'Seminar by David Baker, 2024 Nobel laureate in Chemistry and director of the Institute for Protein Design (University of Washington), on "Advances in computational protein design": using deep learning to design new proteins from scratch for challenges in health, technology and sustainability.' },
  { title: 'Masterclass: Sales (Part 3) with Udai Dhamija', issuer: 'Oxbridge AI X · Online', date: 'Nov 2026', text: 'Third session of a masterclass series on sales for founders and builders.' },
  { title: 'Founder & investor talks', issuer: 'OX1 Incubator, EWOR and Oxford societies', date: 'From Oct 2026', text: 'Fireside chats with Chiron (YC X25), Egoist Machines (YC S26), SV Angel and Browder Capital, and Quinten Selhorst (EWOR) on building and scaling a tech company, plus the OX1 Creative Industries and Biotech & Medtech track launches.' },
];
