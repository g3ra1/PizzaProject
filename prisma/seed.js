import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.pizza.deleteMany();

  await prisma.pizza.createMany({
    data: [
      { name: "Margherita", description: "Tomato sauce, mozzarella, fresh basil, olive oil", price: 2490, category: "pizza" },
      { name: "Songoku", description: "Tomato sauce, mozzarella, fresh basil, corn, mushroom, ham, olive oil", price: 2990, category: "pizza" },
      { name: "Diavola", description: "Tomato sauce, mozzarella, fresh basil, spicy pepperoni, chili, olive oil", price: 3190, category: "pizza" },
      { name: "Tiramisu", description: "Homemade classic italian dessert", price: 1490, category: "dessert" }
    ]
  });

  console.log("Items loaded successfully!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });