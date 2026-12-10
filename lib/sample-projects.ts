import projectsData from "../data/projects.json";

export interface SampleProject {
  id: string;
  title: string;
  category: string;
  short_description: string;
  full_description: string;
  tech_stack: string[];
  github_url: string | null;
  live_demo_url: string | null;
  image_url: string | null;
}

export const legacySeedProjectTitles = [
  "E-Commerce Microservices",
  "FinTech Dashboard",
  "Cloud Storage Manager",
  "Enterprise Resource Planning (ERP) Core Module",
  "Real-time Team Workspace (WebSockets/Redis)",
  "IoT Smart Fleet Dashboard",
  "Automated CI/CD Tracker",
  "Secure Telemedicine Portal",
  "Decentralized Identity System (Web3)",
];

export const sampleProjects: SampleProject[] = projectsData as SampleProject[];
