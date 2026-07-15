import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminRole = await prisma.role.upsert({
    where: {
      name: "Administrator",
    },
    update: {},
    create: {
      name: "Administrator",
      description: "System Administrator",
    },
  });

  const productionDepartment = await prisma.department.upsert({
    where: {
      code: "PROD",
    },
    update: {},
    create: {
      name: "Production",
      code: "PROD",
      description: "Production Department",
    },
  });

  console.log(adminRole);
  console.log(productionDepartment);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });