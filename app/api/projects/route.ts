import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { legacySeedProjectTitles, sampleProjects } from "@/lib/sample-projects";

const managedProjectTitles = new Set([
  ...legacySeedProjectTitles,
  ...sampleProjects.map((project) => project.title),
]);
const managedProjectIds = new Set(sampleProjects.map((project) => project.id));

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const sampleCreatedAt = new Date();
  const demoProjects = sampleProjects
    .filter((project) => !category || category === "All" || project.category === category)
    .map((project) => ({ ...project, created_at: sampleCreatedAt }));

  try {
    const savedProjects = await prisma.project.findMany({
      where: category && category !== "All" ? { category } : undefined,
      orderBy: { created_at: 'desc' }
    });
    const customProjects = savedProjects.filter(
      (project) => !managedProjectTitles.has(project.title) && !managedProjectIds.has(project.id),
    );

    return NextResponse.json({ success: true, data: [...demoProjects, ...customProjects] });
  } catch {
    return NextResponse.json({ success: true, data: demoProjects });
  }
}
