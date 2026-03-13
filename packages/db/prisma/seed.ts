import prisma from "../src";
import { DEFAULT_CATEGORIES } from "../src/default-categories";

async function seed() {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
      },
    });

    if (!users.length) {
      console.log("No users found. Nothing to seed.");
      return;
    }

    console.log(`Seeding default categories for ${users.length} user(s)...`);

    for (const user of users) {
      console.log(`\nUser: ${user.email}`);

      for (const category of DEFAULT_CATEGORIES) {
        const exists = await prisma.category.findFirst({
          where: {
            userId: user.id,
            name: category.name,
            type: category.type,
          },
        });

        if (exists) {
          console.log(
            `Category "${category.name}" already exists, skipping...`,
          );
          continue;
        }

        await prisma.category.create({
          data: {
            ...category,
            userId: user.id,
          },
        });
        console.log(`✓ Created category: ${category.name}`);
      }
    }

    console.log("\n✓ Categories seeded successfully!");
  } catch (error) {
    console.error("Error seeding categories:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
