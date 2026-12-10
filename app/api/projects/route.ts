import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { legacySeedProjectTitles } from "@/lib/sample-projects";
import { readProjectsJson } from "@/lib/projects-data";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const jsonProjects = await readProjectsJson();

  const managedProjectTitles = new Set([
    ...legacySeedProjectTitles,
    ...jsonProjects.map((project) => project.title),
  ]);
  const managedProjectIds = new Set(jsonProjects.map((project) => project.id));

  const sampleCreatedAt = new Date();
  const demoProjects = jsonProjects
    .filter((project) => !category || category === "All" || project.category === category)
    .map((project) => ({ ...project, created_at: sampleCreatedAt }));

  try {
    const savedProjects = await Promise.race([
      prisma.project.findMany({
        where: category && category !== "All" ? { category } : undefined,
        orderBy: { created_at: "desc" },
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Database query timeout")), 2500)
      ),
    ]);
    const customProjects = savedProjects.filter(
      (project) => !managedProjectTitles.has(project.title) && !managedProjectIds.has(project.id),
    );

    return NextResponse.json({ success: true, data: [...demoProjects, ...customProjects] });
  } catch {
    return NextResponse.json({ success: true, data: demoProjects });
  }
}
