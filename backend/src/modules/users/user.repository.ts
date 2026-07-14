import prisma from "../../config/prisma";
import type { User } from "@prisma/client";

export class UserRepository {
  async findAll(): Promise<User[]> {
    return prisma.user.findMany({
      include: {
        role: true,
        department: true,
      },
    });
  }

  async findById(id: number): Promise<User | null> {
    return prisma.user.findUnique({
      where: { id },
      include: {
        role: true,
        department: true,
      },
    });
  }

  async findByUsername(username: string) {
    return prisma.user.findUnique({
      where: { username },
    });
  }

  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async create(data: {
    fullName: string;
    username: string;
    email: string;
    password: string;
    phone?: string;
    roleId: number;
    departmentId?: number;
  }) {
    return prisma.user.create({
      data,
    });
  }

  async update(id: number, data: Partial<User>) {
    return prisma.user.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.user.delete({
      where: { id },
    });
  }
}

export const userRepository = new UserRepository();