import prisma from "../../config/prisma";

export class ForkliftRepository {
  async findAll() {
    return prisma.forklift.findMany({
      include: {
        department: true,
      },
      orderBy: {
        code: "asc",
      },
    });
  }

  async findById(id: number) {
    return prisma.forklift.findUnique({
      where: { id },
      include: {
        department: true,
      },
    });
  }

  async create(data: {
    code: string;
    name: string;
    brand: string;
    model: string;
    serialNumber: string;
    manufactureYear: number;
    purchaseDate?: Date;
    purchaseCost: number;
    operatingHours: number;
    healthScore: number;
    status: string;
    location: string;
    departmentId: number;
  }) {
    return prisma.forklift.create({
      data,
    });
  }

  async update(id: number, data: Record<string, unknown>) {
    return prisma.forklift.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.forklift.delete({
      where: { id },
    });
  }
}

export const forkliftRepository = new ForkliftRepository();