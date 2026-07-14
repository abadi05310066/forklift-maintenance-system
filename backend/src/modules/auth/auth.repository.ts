import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

class AuthRepository {
  async findByUsername(username: string) {
    return prisma.user.findUnique({
      where: {
        username,
      },
      include: {
        role: true,
        department: true,
      },
    });
  }

  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        role: true,
        department: true,
      },
    });
  }

  async updateLastLogin(id: number) {
    return prisma.user.update({
      where: {
        id,
      },
      data: {
        lastLogin: new Date(),
      },
    });
  }
}

export const authRepository = new AuthRepository();