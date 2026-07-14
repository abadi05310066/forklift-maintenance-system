import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminRole = await prisma.role.create({
    data: {
      name: "Administrator",
      description: "System Administrator"
    }
  });

  console.log(adminRole);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });