export type SolutionStep = {
  label: string;
  detail: string;
};

export type TechDecision = {
  title: string;
  body: string;
};

export type Contribution = {
  title: string;
  body: string;
};

export type MetaCase = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  projectType: string;
  category: string;
  role: string;
  overview: string;
  stack: string[];
  problem: { title: string; body: string[] };
  architecture: { title: string; body: string; steps: SolutionStep[] };
  videoPipeline: { title: string; body: string; steps: SolutionStep[] };
  techDecisions: { title: string; items: TechDecision[] };
  explainability: { title: string; body: string[] };
  challenges: { title: string; items: string[] };
  learnings: { title: string; items: string[] };
  transparencyNote?: string;
  contributions: Contribution[];
};
