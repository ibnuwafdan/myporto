import { NextResponse } from "next/server";
import { readProjectsJson } from "@/lib/projects-data";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const jsonProjects = await readProjectsJson();

  const sampleCreatedAt = new Date();
  const realProjects = jsonProjects
    .filter((project) => !category || category === "All" || project.category === category)
    .map((project) => ({ ...project, created_at: sampleCreatedAt }));

  return NextResponse.json({ success: true, data: realProjects });
}
