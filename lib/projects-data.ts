import { readFile } from "node:fs/promises";
import path from "node:path";
import { sampleProjects, type SampleProject } from "@/lib/sample-projects";

const PROJECTS_JSON_PATH = path.join(process.cwd(), "data", "projects.json");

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
