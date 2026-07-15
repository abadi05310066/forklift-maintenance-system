import { forkliftRepository } from "./forklift.repository";

export class ForkliftService {
  async findAll() {
    return forkliftRepository.findAll();
  }

  async findById(id: number) {
    return forkliftRepository.findById(id);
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
    return forkliftRepository.create(data);
  }

  async update(id: number, data: Record<string, unknown>) {
    return forkliftRepository.update(id, data);
  }

  async delete(id: number) {
    return forkliftRepository.delete(id);
  }
}

export const forkliftService = new ForkliftService();