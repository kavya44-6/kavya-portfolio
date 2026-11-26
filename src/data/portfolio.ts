// ============================================================
// CENTRAL CONFIG — single source of truth for portfolio data.
// Optional project screenshot slots remain reserved at the bottom of `links`.
// ============================================================

export const profile = {
  name: 'Kavya V R',
  initials: 'KVR',
  brandRole: 'Software & AI',
  location: 'Coimbatore, Tamil Nadu, India',
  education: 'B.E. Computer Science and Engineering, Karpagam Institute of Technology',
  academicYear: 'Third Year',
  gradYear: '2028',
  cgpa: '8.75',
  hsc: 'HSC (12th) — PSGR Krishnammal Higher Secondary School, Coimbatore · 2024 · 93.5%',
  headline: 'Computer Science Engineer | Software Development | Applied AI/ML | Cloud & Problem Solving',
  heroTitle: 'Building Ideas into Intelligent, Meaningful Technology.',
  tagline: 'Exploring AI. Engineering Software. Solving Problems.',
  intro:
    "I'm Kavya, a third-year Computer Science Engineering student who enjoys building software applications, exploring AI/ML technologies, understanding cloud systems, and solving challenging technical problems. I learn by building, collaborating with others, and turning concepts into practical solutions.",
  identityLabels: [
    'Software Engineering',
    'Artificial Intelligence & ML',
    'Cloud Technologies',
    'DSA & Problem Solving',
  ],
};

export const links = {
  email: 'mailto:kavya2k06@gmail.com',
  emailLabel: 'kavya2k06@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kavya-vr/',
  github: 'https://github.com/kavya44-6',
  leetcode: 'https://leetcode.com/u/Kavya_V_R/',
  geeksforgeeks: 'https://www.geeksforgeeks.org/profile/24csk3hz?tab=overview',
  hackerrank: 'https://www.hackerrank.com/profile/24CSA47',
  resume: '/Kavya_resume.pdf',
  credentials: {
    aws: 'https://www.credly.com/badges/c7f068cc-5cd9-4192-ba80-a02751bcec6d/public_url',
    docker:
      'https://www.linkedin.com/learning/certificates/723dfe093983065957cc30519738a615166d38c8b3bb258aef055849b91a9b5e?u=403592836',
    genai:
      'https://www.linkedin.com/learning/certificates/7fd7fe9927fa0bd1d1ba9706f0fa30ada7609113783cc0503e231d7faa69d201?u=403592836',
  },
  projectScreenshots: {
    originx: {
      app: '', // PLACEHOLDER — OriginX application screenshot URL
      gradcam: '', // PLACEHOLDER — Grad-CAM explanation screenshot URL
      timeline: '', // PLACEHOLDER — video attention timeline screenshot URL
    },
    nestiq: {
      dashboard: '', // PLACEHOLDER — NestIQ dashboard screenshot URL
      chatbot: '', // PLACEHOLDER — AI chatbot screenshot URL
      matcher: '', // PLACEHOLDER — AI Property Matcher screenshot URL
    },
  },
};

export const stats = [
  { value: 8.75, decimals: 2, suffix: '', label: 'CGPA (B.E. CSE)' },
  { value: 150, decimals: 0, suffix: '+', label: 'Coding Problems Solved' },
  { value: 2, decimals: 0, suffix: '', label: 'Major Technical Projects' },
  { value: 3, decimals: 0, suffix: '', label: 'Professional Credentials' },
];

export const aboutHighlights = [
  {
    id: 'software',
    title: 'Software Engineering',
    body: 'Full-stack development across React frontends, Spring Boot and Flask backends, REST APIs, database operations, and structured authentication.',
  },
  {
    id: 'aiml',
    title: 'Applied AI & ML',
    body: 'Computer vision, deep learning, NLP-related similarity and embeddings, model explainability, and practical AI integration in working applications.',
  },
  {
    id: 'cloud',
    title: 'Cloud & Technology Exploration',
    body: 'AWS Certified Cloud Practitioner with core cloud fundamentals, Docker containerization exposure, and an ongoing focus on scalable system architectures.',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving & Innovation',
    body: 'Consistent DSA practice, coding competitions, 24-hour hackathons, rapid prototyping, and technical experimentation across domains.',
  },
];

export const credentials = [
  {
    id: '01',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    issued: 'September 2026',
    expiration: 'September 2029',
    featured: true,
    summary: 'Validates foundational understanding of AWS cloud services, core architecture concepts, billing, and security basics.',
    verifyUrl: links.credentials.aws,
  },
  {
    id: '02',
    title: 'Docker Foundations Professional Certificate',
    issuer: 'Docker, Inc.',
    issued: 'September 2026',
    expiration: null,
    featured: false,
    summary: 'Covers core containerization principles, images, containers, and modern development workflow foundations.',
    verifyUrl: links.credentials.docker,
  },
  {
    id: '03',
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft (with LinkedIn)',
    issued: 'August 2026',
    expiration: null,
    featured: false,
    summary: 'Explores generative AI fundamentals, model capabilities, responsible AI considerations, and applied use cases.',
    verifyUrl: links.credentials.genai,
  },
];

export const cloudHighlight = {
  eyebrow: 'Cloud & Infrastructure Foundation',
  title: 'Certified Cloud & Containerization Fundamentals',
  description:
    'Backed by AWS Certified Cloud Practitioner and Docker Foundations credentials — focused on understanding core cloud architecture, services, and container workflows before deploying at scale.',
  items: [
    {
      label: 'AWS Certified Cloud Practitioner',
      detail: 'Issued Sep 2026 · Valid through Sep 2029 (Amazon Web Services)',
    },
    {
      label: 'AWS Cloud Fundamentals',
      detail: 'Core cloud concepts, compute/storage primitives, shared responsibility, and security basics',
    },
    {
      label: 'Docker Foundations Professional Certificate',
      detail: 'Issued Sep 2026 (Docker, Inc.) — foundational containerization concepts and workflow exposure',
    },
  ],
  scopeNote:
    'Note: OriginX and NestIQ were built and tested in local development environments — no production AWS deployment is claimed.',
};

export const skills = [
  {
    category: 'Programming Languages',
    items: ['C++', 'Java', 'Python', 'C', 'JavaScript', 'SQL'],
  },
  {
    category: 'Core Computer Science',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS'],
  },
  {
    category: 'Full-Stack Development',
    items: ['React.js', 'Vite', 'HTML', 'CSS', 'Spring Boot', 'Flask', 'REST APIs', 'Spring Security', 'JWT'],
  },
  {
    category: 'AI & Machine Learning',
    items: [
      'Python ML Development',
      'PyTorch',
      'Torchvision',
      'OpenCV',
      'scikit-learn',
      'CNN',
      'Vision Transformers',
      'BiGRU',
      'Attention Mechanisms',
      'Grad-CAM',
      'Librosa',
      'TF-IDF',
      'Sentence Transformers',
      'Google Gemini API',
    ],
  },
  {
    category: 'Database Technologies',
    items: ['MySQL', 'Spring Data JPA', 'Hibernate'],
  },
  {
    category: 'Cloud & Infrastructure',
    items: ['AWS Cloud Fundamentals', 'AWS Certified Cloud Practitioner', 'Docker Fundamentals'],
  },
  {
    category: 'Development & Design Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Eclipse IDE', 'IntelliJ IDEA', 'Figma'],
  },
];

export const engineeringPracticeHighlights = [
  {
    title: 'API & Input Validation',
    detail: 'Checking REST request payloads, missing fields, malformed JSON, upload file types, and HTTP status codes across Flask and Spring Boot endpoints.',
  },
  {
    title: 'Integration & Persistence Checks',
    detail: 'Verifying that frontend calls, Spring Security JWT roles, MySQL persistence via JPA, and ML inference routes stay aligned end to end.',
  },
  {
    title: 'Functional Verification & Debugging',
    detail: 'Comparing expected vs. actual system behaviour, tracing edge cases like variable-length video clips or past visit dates, and isolating failures.',
  },
];

export const testingConcepts = [
  'API Validation',
  'Input Validation',
  'Functional Checks',
  'Integration Awareness',
  'Database Persistence Checks',
  'Debugging',
  'Expected vs Actual Results',
  'Project Validation',
];

export type TestCaseStatus = 'Passed' | 'Failed' | 'Not Executed' | 'Pending';

export type TestCase = {
  id: string;
  module: string;
  scenario: string;
  input: string;
  expected: string;
  actual: string;
  status: TestCaseStatus;
  category: 'NestIQ' | 'OriginX' | 'API Testing' | 'Authentication';
  priority: 'High' | 'Medium' | 'Low';
};

// Prepared illustrative validation cases — honestly marked Not Executed.
export const testCases: TestCase[] = [
  {
    id: 'TC-001',
    module: 'Authentication',
    scenario: 'Customer attempts to access an Owner-only endpoint.',
    input: 'Customer JWT sent in Authorization header to /api/owner/properties.',
    expected: 'HTTP 403 Forbidden — access denied, no resource data leaked.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'Authentication',
    priority: 'High',
  },
  {
    id: 'TC-002',
    module: 'Authentication',
    scenario: 'Login with a valid email but incorrect password.',
    input: 'POST /api/auth/login with valid email and wrong password.',
    expected: 'HTTP 401 Unauthorized with a generic error message (no user enumeration).',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'Authentication',
    priority: 'High',
  },
  {
    id: 'TC-003',
    module: 'Authentication',
    scenario: 'API request with an expired JWT token.',
    input: 'Expired JWT in Authorization header to a protected endpoint.',
    expected: 'HTTP 401 Unauthorized; session treated as invalid.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'Authentication',
    priority: 'High',
  },
  {
    id: 'TC-101',
    module: 'NestIQ / Property Workflow',
    scenario: 'Owner creates a property listing with valid fields.',
    input: 'Valid property payload: title, city, price, description, images.',
    expected: 'HTTP 201 Created; listing persisted in MySQL and returned with an ID.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'NestIQ',
    priority: 'High',
  },
  {
    id: 'TC-102',
    module: 'NestIQ / Property Workflow',
    scenario: 'Agent updates an assigned listing price.',
    input: 'PUT /api/properties/{id} with new price from the assigned agent account.',
    expected: 'HTTP 200 OK; updated price persisted and reflected in response.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'NestIQ',
    priority: 'Medium',
  },
  {
    id: 'TC-103',
    module: 'NestIQ / Inquiry Workflow',
    scenario: 'Customer submits an inquiry on a listed property.',
    input: 'Valid inquiry message from a Customer-role account.',
    expected: 'HTTP 201 Created; inquiry visible to the listing Owner and linked Agent.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'NestIQ',
    priority: 'Medium',
  },
  {
    id: 'TC-104',
    module: 'NestIQ / Site Visit',
    scenario: 'Customer schedules a site visit in the past.',
    input: 'Site visit request with a date earlier than the current date.',
    expected: 'HTTP 400 Bad Request with a validation message for the invalid date.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'NestIQ',
    priority: 'Medium',
  },
  {
    id: 'TC-201',
    module: 'OriginX / Video Pipeline',
    scenario: 'Video upload with an unsupported file format.',
    input: 'A .txt file renamed to .mp4 uploaded to the analysis endpoint.',
    expected: 'Clear validation error; no pipeline crash, no partial inference run.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'OriginX',
    priority: 'High',
  },
  {
    id: 'TC-202',
    module: 'OriginX / Video Pipeline',
    scenario: 'Frame extraction on a very short video clip.',
    input: 'A 1-second video with fewer than the 16 sampled target frames.',
    expected: 'Graceful padding/masking via attention mask without a runtime error.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'OriginX',
    priority: 'Medium',
  },
  {
    id: 'TC-203',
    module: 'OriginX / Explainability',
    scenario: 'Video attention timeline and confidence render alongside verdict.',
    input: 'A completed video inference returning Real / Fake classification.',
    expected: 'Explanation timeline displayed with confidence score and thresholded verdict.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'OriginX',
    priority: 'High',
  },
  {
    id: 'TC-301',
    module: 'API Testing',
    scenario: 'Request to an undefined REST endpoint.',
    input: 'GET /api/nonexistent-route.',
    expected: 'HTTP 404 Not Found with a structured JSON error body.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'API Testing',
    priority: 'Low',
  },
  {
    id: 'TC-302',
    module: 'API Testing',
    scenario: 'POST request missing required body fields.',
    input: 'POST /api/properties with an empty JSON body.',
    expected: 'HTTP 400 Bad Request listing all missing required fields.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'API Testing',
    priority: 'Medium',
  },
  {
    id: 'TC-303',
    module: 'API Testing',
    scenario: 'Malformed JSON in a request body.',
    input: 'POST /api/auth/login with syntactically invalid JSON.',
    expected: 'HTTP 400 Bad Request; server does not throw an unhandled exception.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'API Testing',
    priority: 'Medium',
  },
  {
    id: 'TC-304',
    module: 'API Testing',
    scenario: 'HTTP status-code verification across core NestIQ endpoints.',
    input: 'Smoke pass over login, property list, and inquiry endpoints with valid inputs.',
    expected: 'Correct 2xx status codes and consistent response schema on each endpoint.',
    actual: 'To be recorded after formal execution.',
    status: 'Not Executed',
    category: 'API Testing',
    priority: 'High',
  },
];

export const hackathonActivities = [
  {
    id: 'devpost',
    title: 'Online Hackathons — Devpost',
    takeaway: 'Breaking down problem statements & rapid prototyping',
    body: 'Participated in online hackathons and innovation challenges on Devpost — turning open-ended prompts into structured prototypes within tight submission windows.',
  },
  {
    id: 'unstop',
    title: 'Online Hackathons — Unstop',
    takeaway: 'Exploring unfamiliar tech & adapting to criteria',
    body: 'Took part in online challenges on Unstop across varied themes, learning new tools quickly and refining project pitches for review.',
  },
  {
    id: 'offline-24h',
    title: 'Offline 24-Hour Hackathons',
    takeaway: 'Working within strict deadlines & team coordination',
    body: 'Competed in in-person 24-hour hackathons, dividing frontend, backend, and presentation tasks with teammates to ship a working demo overnight.',
  },
  {
    id: 'coding-24h',
    title: '24-Hour Coding Competitions',
    takeaway: 'Sustained analytical focus under time pressure',
    body: 'Participated in 24-hour coding contests, strengthening logical thinking, edge-case discipline, and accuracy across extended problem sets.',
  },
  {
    id: 'collab',
    title: 'Team-Based Development Sprints',
    takeaway: 'Integrating modules & explaining technical decisions',
    body: 'Collaborated in team builds where clear module boundaries, rapid integration debugging, and concise explanation of design trade-offs mattered as much as code.',
  },
  {
    id: 'prototyping',
    title: 'Rapid Prototyping & Iteration',
    takeaway: 'Adapting cleanly when requirements evolve',
    body: 'Practiced scoping minimal working slices early, validating core flows first, and adapting implementations quickly when constraints or feedback shifted.',
  },
];

export const beyondCodeCards = [
  {
    id: 'communication',
    title: 'Technical Communication & Presentation',
    badge: 'Architecture & Demos',
    body: 'Explaining technical concepts, presenting system architectures, preparing structured project documentation, and walking reviewers through live application flows and engineering trade-offs — grounded in the OriginX and NestIQ case studies and presentations.',
    highlights: ['Architecture walkthroughs', 'Engineering trade-offs', 'Project documentation', 'Working app demos'],
  },
  {
    id: 'ownership',
    title: 'Ownership & Collaboration',
    badge: 'Individual & Team Scope',
    body: 'Took solo end-to-end responsibility for NestIQ across backend, frontend, MySQL, and AI integration, while owning the video detection pipeline and Flask integration on OriginX alongside teammates building image and audio modules.',
    highlights: ['Solo capstone delivery', 'Cross-module integration', 'Clear team boundaries', 'Accountability'],
  },
  {
    id: 'adaptability',
    title: 'Adaptability & Multitasking',
    badge: 'Parallel Execution',
    body: 'Managing B.E. CSE coursework alongside full-stack development, AI/ML experimentation, regular DSA practice, time-boxed hackathons, and technical presentations — switching smoothly between coding, debugging, and communicating.',
    highlights: ['Academic coursework', 'Full-stack & ML builds', 'DSA & hackathons', 'Technical writing'],
  },
  {
    id: 'learning',
    title: 'Academic Foundation & Continuous Learning',
    badge: '8.75 CGPA · Class of 2028',
    body: 'Third-year Computer Science Engineering student at Karpagam Institute of Technology (8.75 CGPA; 93.5% HSC 12th), pairing core CS fundamentals with hands-on projects, AWS/Docker/GenAI credentials, and steady algorithmic problem solving.',
    highlights: ['Karpagam Institute of Technology', '93.5% HSC (12th)', 'AWS & Docker certified', 'Project-driven study'],
  },
  {
    id: 'design',
    title: 'Design & Product Thinking',
    badge: 'UI/UX Exercise (Non-Deployed)',
    body: 'Practiced requirements gathering, user personas, low-fidelity wireframes, high-fidelity Figma prototypes, usability considerations, and UI component structure through the Musicly UI/UX prototype — clearly scoped as a design exercise rather than a deployed software product.',
    highlights: ['Musicly UI/UX prototype', 'Personas & wireframes', 'Figma prototyping', 'Usability thinking'],
  },
];

export const contactOpenTo = [
  'Software Development Internships',
  'AI / ML Opportunities',
  'Cloud & Emerging Tech',
  'Technical Collaborations',
  'Hackathons & Challenges',
  'Research & Learning',
];

export const navSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'beyond-code', label: 'Beyond Code' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];
