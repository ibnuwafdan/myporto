import { PrismaClient } from "@prisma/client";
import { legacySeedProjectTitles, sampleProjects } from "../lib/sample-projects";

const prisma = new PrismaClient();

async function main() {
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
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
