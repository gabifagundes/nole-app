import prisma from "../src";

const categories = [
  { name: "Supermercado", type: "EXPENSE" as const, color: "green" },
  { name: "Coisas para Casa", type: "EXPENSE" as const, color: "blue" },
  { name: "Eletrônicos", type: "EXPENSE" as const, color: "purple" },
  { name: "Assinaturas", type: "EXPENSE" as const, color: "red" },
  { name: "Roupas", type: "EXPENSE" as const, color: "pink" },
  { name: "Beleza", type: "EXPENSE" as const, color: "pink" },
  { name: "Presente", type: "EXPENSE" as const, color: "yellow" },
  { name: "Farmácia", type: "EXPENSE" as const, color: "red" },
  { name: "Saúde", type: "EXPENSE" as const, color: "red" },
  { name: "Outros", type: "EXPENSE" as const, color: "gray" },
  { name: "Desenvolvimento", type: "EXPENSE" as const, color: "purple" },
  { name: "Carro", type: "EXPENSE" as const, color: "blue" },
  { name: "Transporte Aplicativo", type: "EXPENSE" as const, color: "yellow" },
  { name: "Alimentação Delivery", type: "EXPENSE" as const, color: "orange" },
  { name: "Restaurantes & Bares", type: "EXPENSE" as const, color: "orange" },
  { name: "Entretenimento", type: "EXPENSE" as const, color: "purple" },
  { name: "Viagens", type: "EXPENSE" as const, color: "blue" },
  { name: "Lazer", type: "EXPENSE" as const, color: "teal" },
  { name: "Moradia", type: "EXPENSE" as const, color: "brown" },
  { name: "Contas", type: "EXPENSE" as const, color: "gray" },
  { name: "Investimento", type: "EXPENSE" as const, color: "green" },
  { name: "Educação", type: "EXPENSE" as const, color: "blue" },
  { name: "Divida", type: "EXPENSE" as const, color: "red" },
  { name: "Negócio", type: "EXPENSE" as const, color: "purple" },
  { name: "Cartões Vitória", type: "EXPENSE" as const, color: "pink" },
  { name: "Receita", type: "INCOME" as const, color: "green" },
  { name: "Fatura do Cartão", type: "EXPENSE" as const, color: "red" },
  { name: "Transferência", type: "EXPENSE" as const, color: "blue" },
  { name: "Taxas de Banco", type: "EXPENSE" as const, color: "red" },
  { name: "Pets", type: "EXPENSE" as const, color: "orange" },
  { name: "Custo Empresa", type: "EXPENSE" as const, color: "gray" },
  { name: "Padarias", type: "EXPENSE" as const, color: "orange" },
  { name: "Bebidas", type: "EXPENSE" as const, color: "yellow" },
  { name: "Intercambio", type: "EXPENSE" as const, color: "purple" },
  { name: "Transporte Malta", type: "EXPENSE" as const, color: "blue" },
  {
    name: "Restaurantes & Bares Malta",
    type: "EXPENSE" as const,
    color: "orange",
  },
  { name: "Viagens Malta", type: "EXPENSE" as const, color: "blue" },
  { name: "Entretenimento Malta", type: "EXPENSE" as const, color: "purple" },
];

async function seed() {
  try {
    // Get the first user to associate categories with
    const user = await prisma.user.findFirst();

    if (!user) {
      console.error("No user found in database. Please create a user first.");
      process.exit(1);
    }

    console.log(`Seeding categories for user: ${user.email}`);

    // Insert categories
    for (const category of categories) {
      const exists = await prisma.category.findFirst({
        where: {
          name: category.name,
          userId: user.id,
        },
      });

      if (exists) {
        console.log(`Category "${category.name}" already exists, skipping...`);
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

    console.log("\n✓ Categories seeded successfully!");
  } catch (error) {
    console.error("Error seeding categories:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
