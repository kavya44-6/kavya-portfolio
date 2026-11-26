import type { MetaCase } from './caseTypes';

export const originx: MetaCase = {
  id: 'originx',
  index: '01',
  title: 'OriginX',
  subtitle: 'Explainable Multimodal Deepfake Detection System',
  projectType: 'Team Project',
  category: 'Applied AI / Deep Learning / Computer Vision',
  role: 'Video Model Development & Integration',
  overview:
    'An explainable multimodal deepfake detection system built to analyse images, audio, and videos for potential manipulation or AI generation. OriginX pairs deep-learning models with human-interpretable outputs — including Grad-CAM visualizations, a video attention timeline, confidence scores, and risk-level assessment — so verdicts can be inspected rather than taken blindly.',
  stack: [
    'Python',
    'PyTorch',
    'Torchvision',
    'OpenCV',
    'Flask',
    'Librosa',
    'CNN',
    'Vision Transformer (ViT-Base)',
    'BiGRU with Attention',
    'Grad-CAM',
    'FaceNet',
    'MediaPipe',
  ],
  problem: {
    title: 'Problem Statement',
    body: [
      'Synthetic and manipulated media across images, audio, and video has become realistic enough to mislead casual viewers, making media verification a practical engineering challenge.',
      'A bare Real/Fake label does not tell a human reviewer why a clip was flagged or how certain the model is. OriginX focuses on combining multimodal detection with interpretable evidence — Grad-CAM heatmaps, frame-level attention timelines, confidence scores, and risk-level context — inside a unified Flask application.',
    ],
  },
  architecture: {
    title: 'Multimodal System Architecture',
    body: 'OriginX routes each media modality through dedicated preprocessing and model inference, then presents classification outputs alongside confidence and explainability artifacts.',
    steps: [
      { label: 'Media Input', detail: 'Image, audio, or video uploaded through the Flask interface' },
      { label: 'Modality Preprocessing', detail: 'OpenCV frame sampling & face cropping (FaceNet/MediaPipe); audio extraction' },
      { label: 'Modality Models', detail: 'Image & audio modules (teammates) · Video hybrid model (my work)' },
      { label: 'Decision & Thresholding', detail: 'Classification output with confidence score, risk assessment, and threshold tuning' },
      { label: 'Explainability Layer', detail: 'Grad-CAM heatmaps and video temporal attention timeline' },
    ],
  },
  videoPipeline: {
    title: 'Video Pipeline & Model Architecture — My Contribution',
    body: 'Within the team project, I owned the video detection pathway from raw upload preprocessing through temporal modeling and Flask backend integration.',
    steps: [
      { label: 'Video Upload & Handling', detail: 'Ingested via Flask and decoded with OpenCV' },
      { label: '16-Frame Sampling & Face Preprocessing', detail: 'Sampled 16 frames per video with face detection and cropping (FaceNet / MediaPipe)' },
      { label: 'Frozen ViT-Base Feature Extraction', detail: 'Pretrained Vision Transformer (ViT-Base) kept frozen to extract per-frame embeddings' },
      { label: 'Trained BiGRU + Masked Attention', detail: 'Trained on 720 videos to model temporal inconsistencies across sampled frame sequences' },
      { label: 'Decision Threshold Calibration', detail: 'Validation decision threshold tuned to 0.410 for classification output' },
      { label: 'Explainability & Flask Serving', detail: 'Connected inference, video attention timeline, confidence, and risk output to Flask' },
    ],
  },
  techDecisions: {
    title: 'Engineering Decisions',
    items: [
      {
        title: 'Frozen pretrained ViT-Base (not fine-tuned)',
        body: 'Keeping ViT-Base frozen avoided overfitting on a 720-video dataset and focused training capacity and compute squarely on the lightweight temporal sequence classifier.',
      },
      {
        title: 'BiGRU with masked attention over 16 frames',
        body: 'Temporal artifacts often show up across transitions between frames rather than in isolated stills. Sampling 16 frames and training a BiGRU with masked attention handles variable clip lengths and produces per-frame weights for the attention timeline.',
      },
      {
        title: 'Threshold tuning (0.410) & explainability pairing',
        body: 'Calibrating the validation decision threshold to 0.410 and pairing predictions with confidence scores, risk assessment, and attention timelines keeps outputs inspectable instead of opaque.',
      },
      {
        title: 'Flask backend integration',
        body: 'Wrapping the video preprocessing and inference pipeline inside Flask kept upload handling, preprocessing alignment, and UI result presentation simple to test and integrate with the wider team app.',
      },
    ],
  },
  explainability: {
    title: 'Explainability & Presentation',
    body: [
      'Grad-CAM overlays highlight spatial regions influencing frame-level inspection, helping reviewers examine whether visual focus aligns with facial manipulation cues rather than background noise.',
      'For video predictions, the BiGRU masked-attention weights drive a temporal attention timeline showing which sampled frames contributed most to the verdict, presented alongside confidence scores and risk-level assessment.',
    ],
  },
  challenges: {
    title: 'Technical Challenges',
    items: [
      'Preventing preprocessing mismatch between training and Flask inference: frame sampling (16 frames) and OpenCV/face-cropping steps had to remain identical at inference time.',
      'Handling shorter or uneven video sequences cleanly using masked attention so missing or padded frames do not skew temporal aggregation.',
      'Integrating a multi-stage PyTorch vision + sequence pipeline cleanly into Flask without breaking request responsiveness or output formatting.',
      'Coordinating shared interfaces with teammates building the separate image and audio detection components.',
    ],
  },
  learnings: {
    title: 'What I Learned',
    items: [
      'How frozen visual backbones (ViT-Base) pair effectively with trained sequence heads (BiGRU) when working under realistic dataset sizes (720 videos).',
      'Why preprocessing consistency and threshold calibration (0.410 on validation) matter as much as model architecture in end-to-end ML systems.',
      'How to communicate model uncertainty and attention outputs cleanly so non-ML users can interpret predictions.',
    ],
  },
  contributions: [
    {
      title: 'Video preprocessing & inference pipeline',
      body: 'Built the OpenCV-based pipeline sampling 16 frames per video with face preprocessing, integrated end to end with the Flask backend.',
    },
    {
      title: 'Hybrid temporal model (Frozen ViT-Base + Trained BiGRU)',
      body: 'Used frozen pretrained ViT-Base for frame-level feature extraction and trained a BiGRU temporal classifier with masked attention across 720 videos, tuning the validation decision threshold to 0.410.',
    },
    {
      title: 'Attention timeline & prediction output',
      body: 'Contributed to the video attention timeline, confidence/risk presentation, and backend serving of video detection results.',
    },
    {
      title: 'Team scope (developed by teammates)',
      body: 'The image-manipulation and audio-deepfake detection modules were developed by other team members. My individual responsibility was the video modality and its integration.',
    },
  ],
};

export const nestiq: MetaCase = {
  id: 'nestiq',
  index: '02',
  title: 'NestIQ',
  subtitle: 'AI-Powered Trust-Centric Real Estate Recommendation and Management Platform',
  projectType: 'Individual Capstone Project',
  category: 'Full-Stack Engineering / Applied AI / Backend Architecture',
  role: 'Solo End-to-End Full-Stack & AI Development',
  overview:
    'An AI-powered real estate discovery and management platform built independently from scratch as an individual capstone. NestIQ combines a React + Vite frontend, a Spring Boot 3 + MySQL backend secured with JWT and role-based access control, and applied AI services for explainable property matching, trust scoring, price-anomaly detection, rent estimation, descriptions, and chatbot assistance.',
  stack: [
    'Java 17',
    'Spring Boot 3',
    'React.js',
    'Vite',
    'JavaScript',
    'MySQL',
    'Spring Security',
    'JWT',
    'Spring Data JPA',
    'Hibernate',
    'Random Forest',
    'TF-IDF',
    'Cosine Similarity',
    'Sentence Transformers / MiniLM',
    'Google Gemini API',
  ],
  problem: {
    title: 'Problem Statement',
    body: [
      'Online property discovery often overwhelms buyers and renters with unstructured listings, opaque trust signals, and disconnected communication between property owners, agents, and customers.',
      'NestIQ explores how a single full-stack platform can unify structured Owner–Agent–Customer workflows with explainable AI matching, transparent rule-based trust and price-anomaly checks, and natural-language property assistance.',
    ],
  },
  architecture: {
    title: 'Full-Stack System Architecture',
    body: 'A layered Java 17 / Spring Boot 3 architecture paired with a React + Vite client, stateless JWT security, MySQL persistence via Spring Data JPA / Hibernate, and modular AI components.',
    steps: [
      { label: 'React + Vite Client', detail: 'Role-specific dashboards and discovery UI built in JavaScript & React' },
      { label: 'Spring Boot 3 REST APIs', detail: 'Java 17 layered controllers, services, and DTO boundaries' },
      { label: 'Spring Security & JWT', detail: 'Stateless token auth and role-based access control (Owner, Agent, Customer)' },
      { label: 'Core Workflows & Trust Engine', detail: 'Listings, inquiries, site visits, five-component trust score, anomaly flags' },
      { label: 'MySQL + JPA / Hibernate', detail: 'Relational persistence for users, properties, agent assignments, inquiries, and visits' },
      { label: 'Applied AI Services', detail: 'Sentence Transformers/MiniLM, TF-IDF & Cosine Similarity, Random Forest, Gemini API' },
    ],
  },
  videoPipeline: {
    title: 'Role-Based Platform Workflow',
    body: 'Every action passes through role-checked API endpoints connecting Owners, Agents, and Customers around verified listing workflows.',
    steps: [
      { label: 'Owner', detail: 'Registers property, views trust indicators, and assigns an agent' },
      { label: 'Agent', detail: 'Manages assigned listings, verification status, and client inquiries' },
      { label: 'Trust & Anomaly Pass', detail: 'Computes five-component trust score and checks price >=35% below city benchmark' },
      { label: 'AI Property Matcher', detail: 'Ranks matches by affordability, requirements, and preferences with explanations' },
      { label: 'Customer Discovery', detail: 'Explores ranked matches, uses chatbot assistance, and submits inquiries' },
      { label: 'Site-Visit Scheduling', detail: 'Books and tracks property visits within the platform' },
    ],
  },
  techDecisions: {
    title: 'Frontend, Backend & AI Decisions',
    items: [
      {
        title: 'Spring Boot 3 + JPA / Hibernate + MySQL',
        body: 'Separating controllers, services, and JPA/Hibernate repositories kept business logic clean and ensured every user, listing, inquiry, and site-visit workflow persists reliably in MySQL.',
      },
      {
        title: 'JWT + Spring Security role separation',
        body: 'Owner, Agent, and Customer boundaries are enforced on backend routes via Spring Security and JWT claims rather than relying solely on frontend UI hiding.',
      },
      {
        title: 'Multi-technique AI layer with fallbacks',
        body: 'Combines Sentence Transformers / MiniLM, TF-IDF, and Cosine Similarity for property matching, Random Forest for prototype rent prediction, and Gemini API for descriptions and chatbot replies — with rule-based fallbacks when external APIs are unavailable.',
      },
      {
        title: 'Rule-based trust & price-anomaly engine',
        body: 'Using explicit rules (five trust components + >=35% below city-benchmark flagging) keeps anomaly warnings predictable, auditable, and easy to explain to users.',
      },
    ],
  },
  explainability: {
    title: 'AI Matching, Trust Scoring & Rent Prototype',
    body: [
      'Property matching combines semantic and lexical similarity (Sentence Transformers / MiniLM, TF-IDF, Cosine Similarity) with affordability and lifestyle preferences, attaching natural-language explanations to ranked results.',
      'The trust engine computes a five-component rule-based score alongside verification indicators and flags potential price anomalies when a listing sits at least 35% below its city benchmark.',
      'Rent prediction uses a Random Forest model trained on a synthetic dataset of 500 Tamil Nadu property records strictly as a prototype feature — not a validated real-world market valuation.',
    ],
  },
  challenges: {
    title: 'Challenges & Engineering Decisions',
    items: [
      'Designing clean relational boundaries in MySQL and JPA/Hibernate across three distinct user roles, property ownership, agent assignments, inquiries, and site visits.',
      'Enforcing role-based authorization consistently across REST APIs so Customer, Agent, and Owner endpoints remain isolated.',
      'Keeping AI features resilient: integrating Google Gemini API for descriptions and property-specific Q&A while adding rule-based fallbacks for selected features.',
      'Being transparent about prototype scope: distinguishing functional local persistence and rule engines from synthetic rent-prediction training data and non-production integrations.',
    ],
  },
  learnings: {
    title: 'Lessons Learned',
    items: [
      'End-to-end ownership of a full-stack application — from schema design and JWT security in Java/Spring Boot to React state management and API integration.',
      'How to pair deterministic rule-based logic (trust scoring, anomaly benchmarks, fallbacks) with ML/LLM capabilities so the product remains reliable.',
      'Why honest scoping around synthetic datasets, local environments, and simulated external checks is essential in engineering documentation.',
    ],
  },
  transparencyNote:
    'Prototype Transparency: Rent prediction was developed on a synthetic dataset of 500 Tamil Nadu property records for prototype demonstration and does not represent validated real-world pricing. Selected AI features include rule-based fallbacks, and NestIQ is demonstrated locally without production cloud hosting, live OTP SMS delivery, or third-party KYC API integrations.',
  contributions: [
    {
      title: 'Solo full-stack architecture & security',
      body: 'Designed and built the entire application independently: Java 17 / Spring Boot 3 REST APIs, Spring Security + JWT RBAC, MySQL + JPA/Hibernate persistence, and React + Vite dashboards.',
    },
    {
      title: 'Explainable AI property matching & Gemini integration',
      body: 'Implemented ranking using embeddings (Sentence Transformers / MiniLM), TF-IDF, and Cosine Similarity with natural-language explanations, plus Gemini-powered property descriptions and chatbot with rule-based fallbacks.',
    },
    {
      title: 'Trust score, anomaly detection & rent prototype',
      body: 'Built the five-component rule-based trust score, verification indicators, city-benchmark (>=35% below) anomaly detector, and prototype Random Forest rent predictor on 500 synthetic records.',
    },
    {
      title: 'Domain workflows',
      body: 'Implemented Owner–Agent property management assignments, structured customer inquiries, and site-visit scheduling end to end.',
    },
  ],
};

export const implementedFeatures = [
  'Three-role architecture & dashboards: Owner, Agent, and Customer',
  'AI Property Matcher with ranked recommendations and explanations',
  'Five-component rule-based property trust score & verification indicators',
  'City-specific price comparisons & anomaly detection (>=35% below benchmark)',
  'AI-assisted property descriptions & chatbot (Gemini API + rule-based fallbacks)',
  'Prototype rent prediction (Random Forest on 500 synthetic TN records)',
  'Property inquiries, Owner–Agent assignment workflows & site-visit scheduling',
  'JWT authentication, role-based access control & MySQL / JPA / Hibernate persistence',
];
