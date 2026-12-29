import { readFile } from "node:fs/promises";
import path from "node:path";
import { sampleProjects, type SampleProject } from "@/lib/sample-projects";
import certificatesFallback from "../data/certificates.json";
import awardsFallback from "../data/awards.json";

export interface PortfolioMilestone {
  id: string;
  title: string;
  title_en?: string;
  issuer: string;
  issuer_en?: string;
  year: string;
  year_en?: string;
  description: string;
  description_en?: string;
  image_url?: string | null;
}

const PROJECTS_JSON_PATH = path.join(process.cwd(), "data", "projects.json");
const CERTIFICATES_JSON_PATH = path.join(process.cwd(), "data", "certificates.json");
const AWARDS_JSON_PATH = path.join(process.cwd(), "data", "awards.json");

export async function readProjectsJson(): Promise<SampleProject[]> {
  try {
    const raw = await readFile(PROJECTS_JSON_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as SampleProject[];
    }
    return sampleProjects;
  } catch {
    return sampleProjects;
  }
}

export async function readCertificatesJson(): Promise<PortfolioMilestone[]> {
  try {
    const raw = await readFile(CERTIFICATES_JSON_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as PortfolioMilestone[];
    }
    return certificatesFallback as PortfolioMilestone[];
  } catch {
    return certificatesFallback as PortfolioMilestone[];
  }
}

export async function readAwardsJson(): Promise<PortfolioMilestone[]> {
  try {
    const raw = await readFile(AWARDS_JSON_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as PortfolioMilestone[];
    }
    return awardsFallback as PortfolioMilestone[];
  } catch {
    return awardsFallback as PortfolioMilestone[];
  }
}
