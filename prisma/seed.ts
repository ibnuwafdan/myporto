import { PrismaClient } from "@prisma/client";
import { legacySeedProjectTitles, sampleProjects } from "../lib/sample-projects";

const prisma = new PrismaClient();

// ---------------------------------------------------------------------------
// Skill data — disesuaikan untuk persona Junior Software Developer yang kredibel
// ---------------------------------------------------------------------------
const managedSkillCategories = [
  {
    category_name: "Frontend & UI",
    skills: [
      { skill_name: "Tailwind CSS & Responsive UI", proficiency_percentage: 88 },
      { skill_name: "HTML5 & Semantic Structure", proficiency_percentage: 85 },
      { skill_name: "React & Next.js (App Router)", proficiency_percentage: 80 },
      { skill_name: "JavaScript (ES6+) & TypeScript", proficiency_percentage: 78 },
    ],
  },
  {
    category_name: "Backend & Database",
    skills: [
      { skill_name: "REST API & JSON Handling", proficiency_percentage: 80 },
      { skill_name: "Node.js & Next.js API Routes", proficiency_percentage: 75 },
      { skill_name: "Prisma ORM", proficiency_percentage: 74 },
      { skill_name: "PostgreSQL & Relational Data", proficiency_percentage: 72 },
    ],
  },
  {
    category_name: "Tools & Workflow",
    skills: [
      { skill_name: "VS Code & Debugging Tools", proficiency_percentage: 85 },
      { skill_name: "Git & Version Control (GitHub)", proficiency_percentage: 82 },
      { skill_name: "Deployment di Vercel", proficiency_percentage: 80 },
      { skill_name: "Postman (API Testing)", proficiency_percentage: 78 },
    ],
  },
];

const managedSkillCategoryNames = [
  "Web Development",
  "Cloud & Infrastructure",
  "Database & Architecture",
  ...managedSkillCategories.map((c) => c.category_name),
];

async function main() {
  // -------------------------------------------------------------------------
  // Seed projects
  // -------------------------------------------------------------------------
  console.log("Seeding sample projects...");

  const managedProjectTitles = [
    ...legacySeedProjectTitles,
    ...sampleProjects.map((project) => project.title),
  ];

  // Replace only sample records owned by this seed; leave unrelated projects untouched.
  await prisma.$transaction(async (transaction) => {
    await transaction.project.deleteMany({
      where: {
        OR: [
          { title: { in: managedProjectTitles } },
          { id: { in: sampleProjects.map((project) => project.id) } },
        ],
      },
    });

    for (const project of sampleProjects) {
      await transaction.project.create({ data: project });
    }
  });

  console.log("Sample projects seeded successfully.");

  // -------------------------------------------------------------------------
  // Seed skill categories & skills
  // -------------------------------------------------------------------------
  console.log("Seeding skill categories and skills...");

  // Delete old managed categories (cascades to their skills via onDelete: Cascade).
  await prisma.skillCategory.deleteMany({
    where: { category_name: { in: managedSkillCategoryNames } },
  });

  for (const categoryData of managedSkillCategories) {
    await prisma.skillCategory.create({
      data: {
        category_name: categoryData.category_name,
        skills: {
          create: categoryData.skills,
        },
      },
    });
  }

  console.log("Skill categories and skills seeded successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
