import prisma from "../src";
import { DEFAULT_CATEGORIES } from "../src/default-categories";

async function seed() {
  try {
    console.log("Seeding global default categories...");

    for (const category of DEFAULT_CATEGORIES) {
      const exists = await prisma.category.findFirst({
        where: {
          userId: null,
          name: category.name,
          type: category.type,
        },
      });

      if (exists) {
        console.log(`Category "${category.name}" already exists, skipping...`);
        continue;
      }

      await prisma.category.create({
        data: {
          ...category,
          userId: null,
        },
      });
      console.log(`✓ Created category: ${category.name}`);
    }

    console.log("\n✓ Global categories seeded successfully!");
  } catch (error) {
    console.error("Error seeding categories:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
